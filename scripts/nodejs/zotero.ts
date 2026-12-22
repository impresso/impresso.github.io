import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import fs from 'node:fs'
import { Command } from 'commander'
import pkg from './package.json' with { type: 'json' }

declare module 'axios' {
  interface AxiosRequestConfig {
    retry?: number
    retryDelay?: number
  }
}

type Params = Record<string, unknown>
type Headers = Record<string, string>
type ZoteroItem = unknown

axios.interceptors.response.use(undefined, (err) => {
  const { config, message } = err as {
    config?: AxiosRequestConfig
    message: string
  }
  if (!config?.retry) {
    return Promise.reject(err)
  }
  // retry while Network timeout or Network Error
  if (!(message.includes('timeout') || message.includes('Network Error'))) {
    return Promise.reject(err)
  }
  config.retry -= 1
  const delayRetryRequest = new Promise<void>((resolve) => {
    setTimeout(() => {
      console.log('retry the request', config.url)
      resolve()
    }, config.retryDelay || 1000)
  })
  return delayRetryRequest.then(() => axios(config))
})

const totalResults = (res: AxiosResponse): number =>
  parseInt(res.headers['total-results'], 10)

const get_zotero_group_items = async (
  gid: string,
  opts: Params = {}
): Promise<AxiosResponse<ZoteroItem[]>> => {
  const params = {
    start: 0,
    limit: 25,
    sort: 'dateAdded',
    include: 'data,csljson',
    retry: 3,
    retryDelay: 3000,
    ...opts,
  }
  console.log('\n get_zotero_group_items')
  console.log(` - gid:${gid}, params: ${JSON.stringify(params)}`)
  const url = `https://api.zotero.org/groups/${gid}/items`
  try {
    const res = await axios.get<ZoteroItem[]>(url, { params })
    console.log(` - url:${res.config.url}, params: ${JSON.stringify(params)}`)
    return res
  } catch (err) {
    console.error(err)
    throw err
  }
}

const get_zotero_collection_items = async (
  gid: string,
  cid: string,
  opts: Params = {},
  headers: Headers = {}
): Promise<AxiosResponse<ZoteroItem[]> | null> => {
  const params = {
    start: 0,
    limit: 25,
    sort: 'dateAdded',
    include: 'csljson',
    v: 3,
    ...opts,
  }

  console.log('\n get_zotero_collection_items')
  console.log(` - gid:${gid}, cid: ${cid}`)
  console.log(` - params: ${JSON.stringify(params)}`)
  if (headers.Authorization) {
    console.log(` - token:*** (using token=YES)`)
  }
  const url = `https://api.zotero.org/groups/${gid}/collections/${cid}/items/top`
  try {
    const res = await axios.get<ZoteroItem[]>(url, {
      params,
      retry: 3,
      retryDelay: 3000,
      headers,
    })
    console.log(` - url:${res.config.url}, params: ${JSON.stringify(params)}`)
    console.log(' - res.status:', res.status)
    console.log(' - total result:', totalResults(res))
    return res
  } catch (err) {
    const e = err as Error
    console.error('Error', e.name)
    console.error(e.message)
    return null
  }
}

async function downloadCollection(
  gid: string,
  cid: string,
  output: string,
  { limit = 25 }: { limit?: number } = {}
) {
  const token = process.env.ZOTERO_TOKEN || null
  const headers: Headers = token ? { Authorization: `Bearer ${token}` } : {}
  console.log('\n downloadCollection')
  console.log(` gid:${gid}, cid: ${cid}`)
  console.log(` output: ${output}`)
  console.log(` token: ${token ? '***' : 'NO'}`)
  console.log(` limit: ${limit}`)
  const res = await get_zotero_collection_items(gid, cid, {}, headers)
  if (!res) {
    return
  }
  const { data: items } = res
  const allItems = [...items]
  const total = totalResults(res)
  const loops = Math.ceil(total / limit)

  console.log(' total', total)
  console.log(' limit', limit)
  console.log(' loops', loops)
  console.log(' items.length', items.length)
  for (let i = 1; i < loops; i++) {
    console.log(' loop:', i)
    const res = await get_zotero_collection_items(
      gid,
      cid,
      { start: i * limit, limit },
      headers
    )
    if (!res) {
      console.log(' - res is null! break at loop ', i)
      break
    }
    const { data: nextItems } = res
    console.log(' - nextItems.length', nextItems.length)
    allItems.push(...nextItems)
  }
  console.log(' - allItems.length', allItems.length)
  const json = JSON.stringify(allItems, null, 2)
  // rewrite the file
  fs.writeFileSync(output, json)
}

async function downloadGroup(
  gid: string,
  output: string,
  { token }: { token?: string } = {}
) {
  const headers: Headers = token ? { Authorization: `Bearer ${token}` } : {}
  const res = await get_zotero_group_items(gid, { headers })
  const { data: items } = res
  const total = totalResults(res)
  console.log(' - total result', total)
  console.log(' - items.length', items.length)

  while (items.length < total) {
    const res = await get_zotero_group_items(gid, {
      start: items.length,
      headers,
    })
    const { data: nextItems } = res
    console.log(' - nextItems.length', nextItems.length)
    items.push(...nextItems)
  }

  const json = JSON.stringify(items, null, 2)
  fs.writeFileSync(output, json)
}

const program = new Command()

program
  .name('zotero')
  .description(
    'CLI to download zotero items. Available functions: download-collection, download-group'
  )
  .version(pkg.version)

program
  .command('download-collection')
  .argument('<gid>', 'zotero group id')
  .argument('<cid>', 'zotero collection id')
  .argument('<output>', 'output file path')
  .action(downloadCollection)

program
  .command('download-group')
  .argument('<gid>', 'zotero group id')
  .argument('<output>', 'output file path')
  .action(downloadGroup)

program.parse()
