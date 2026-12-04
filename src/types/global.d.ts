// TypeScript 6 默认校验副作用导入；Next 15 只为 *.module.css 提供声明。
// 这里补上全局样式文件的声明，供 `import "./globals.css"` 使用。
declare module "*.css";
