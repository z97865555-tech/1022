const fs = require("fs");
const path = require("path");

const base = path.join(
  process.env.USERPROFILE || "",
  ".cursor/projects/c-Users-HP-Desktop/assets"
);
const out = path.join(__dirname, "../public/images/works/design");
fs.mkdirSync(out, { recursive: true });

const files = {
  cover: "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_1-d7a88151-c57c-4088-b9dd-bfd54d4d8466.png",
  "zodiac/01": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_2__1_-c35b7015-82b6-40d6-8186-230a615308ed.png",
  "zodiac/02": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_2__2_-9febb8f0-2410-4917-937b-6338a34ac2e8.png",
  "zodiac/03": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_2__3_-7b732420-a3af-4e07-9c2e-b9b24cff8ea6.png",
  "zodiac/04": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_2__4_-2ee59e87-9759-49ae-88e5-d0077e1f40b6.png",
  "gaoshan/01": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_3-41efba28-4167-4791-adc7-37f12f443079.png",
  "gaoshan/02": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_3__2_-7c75c5bf-be4d-4b7b-8357-3ea9b628599b.png",
  "gaoshan/03": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_3__3_-bf3079c4-1e44-4b7a-ad1b-7faccfcc05ce.png",
  "dongxi/01": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_4__1_-6147280f-9a48-42c7-8022-93393e0f2c7e.png",
  "dongxi/02": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_4__2_-03d0ac15-871c-4bf5-905f-1ce809dba969.png",
  "dongxi/03": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_4__3_-8c2ad978-262c-4666-a29b-1feed7214f0b.png",
  "dongxi/04": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_4__4_-ffc3f7ff-785d-4982-b26b-b1d891813757.png",
  "dongxi/05": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_4__5_-647c0e10-210c-4b66-86b2-69a8f64a13b8.png",
  "dongxi/06": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_4__6_-01036ce7-582b-4cec-9d8d-5675ebf04d32.png",
  "gude/01": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_5__1_-7f1ec76b-dab4-4176-8fbc-1cf5d6173290.png",
  "gude/02": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_5__2_-f7a7a793-8f46-4362-8d13-791538911808.png",
  "gude/03": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_5__3_-21174745-2384-436b-8629-2a54d04330ab.png",
  "hand-painted/01": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_6__1_-73fbb5b8-54d0-44ec-9715-40042e58e6c6.png",
  "hand-painted/02": "c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_99bb7a79e198c6ced65f1e249b177b31_images_6__2_-aff2f2e4-93b6-4620-9669-2820065d1d12.png",
};

for (const [dest, src] of Object.entries(files)) {
  const destPath = path.join(out, dest.includes("/") ? dest : dest);
  const destDir = path.dirname(destPath);
  fs.mkdirSync(destDir, { recursive: true });
  const finalPath = dest.includes("/")
    ? destPath + ".png"
    : path.join(out, dest + ".png");
  fs.copyFileSync(path.join(base, src), finalPath);
  console.log("copied", finalPath);
}
