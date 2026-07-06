// Type declarations for CSS module side-effect imports
declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}
