// Each page loads its own stylesheets, in order, from public/assets/css.
// React moves them into <head> and waits for them before showing the page.
export default function Styles({ files }: { files: string[] }) {
  return files.map((name) => (
    <link key={name} rel="stylesheet" href={`/assets/css/${name}.css`} precedence="default" />
  ));
}
