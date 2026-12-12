async function run(input, repository) {
  const remote = !Array.isArray(input);
  const files = remote ? await repository('read-stories', null) : input;
  if (!Array.isArray(files) || !files.length || files.length > 30) throw Error('Choose 1–30 stories.');
  return files.map(({file, text}) => {
    if (typeof text !== 'string' || !text.trim() || text.includes('\0') || text.length > 262144) throw Error('Unreadable story: ' + file);
    const name = text.trim().split(/\r?\n/)[0].replace(/^#+\s*/, '');
    return {file, text, name, ...(remote ? {repository: input.repo, revision: input.revision, path: 'qa/stories/' + file} : {})};
  });
}
