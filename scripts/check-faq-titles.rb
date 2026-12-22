# Run after bundle exec jekyll build. The web app displays titles as plain text.
require 'json'

feed = JSON.parse(File.read(File.expand_path('../_site/faq/data.json', __dir__)))
questions = feed.fetch('en').fetch('groups').flat_map { |group| group.fetch('faq') }
questions.each do |question|
  title = question.fetch('title')
  abort "Encoded ampersand in #{question.fetch('id')}: #{title}" if title.include?('&amp;')
end
