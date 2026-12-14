// Deliberate negative fixture. No device or network access.
async function run(stories) {
  return stories.map(({name, text}) => [
    'Scenario: ' + name,
    ...text.split(/\r?\n/).filter(line => /^(Given|When) /.test(line))
  ].join('\n'));
}
