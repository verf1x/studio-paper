import {readFileSync as read, writeFileSync as write, mkdirSync} from "node:fs";
const css = name => read("src/"+name+".css","utf8").trim();
const manifest = JSON.parse(read("manifest.json","utf8"));
const settings = `/* @settings
name: Studio Paper
id: studio-paper
settings:
  - id: studio-oled
    title: Pure black in dark mode
    title.ru: Чёрный фон в тёмном режиме
    type: class-toggle
    default: false
*/`;
for (const name of ["Studio Paper","Studio OLED"]) {
  const main = name === manifest.name;
  const dir = "dist/"+name+"/";
  mkdirSync(dir,{recursive:true});
  const result = [main && settings, css("paper"),
    main ? css("oled") : css("oled").replaceAll(".studio-oled","")
  ].filter(Boolean).join("\n\n")+"\n";
  if (/base64|@import|url\(\s*["']?https?:/i.test(result)) throw Error("Unexpected asset");
  if (main) write("theme.css", result);
  write(dir+"theme.css",result);
  write(dir+"manifest.json",JSON.stringify({...manifest,name},null,2)+"\n");
}
