const {Menu, app} = require('electron');

/**
 * NeoWarp SOLO 是最小化的独立窗口应用：Windows/Linux 不显示应用菜单，
 * macOS 仅保留必需的基础菜单项，不再暴露编辑器 / 主页 / 打包器等入口。
 */
const rebuildMenuBar = () => {
  if (process.platform === 'darwin') {
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      {
        label: app.getName(),
        submenu: [
          {role: 'about'},
          {type: 'separator'},
          {role: 'hide'},
          {role: 'hideOthers'},
          {role: 'unhide'},
          {type: 'separator'},
          {role: 'quit'}
        ]
      },
      {role: 'editMenu'},
      {role: 'windowMenu'}
    ]));
  } else {
    Menu.setApplicationMenu(null);
  }
};

rebuildMenuBar();

module.exports = rebuildMenuBar;
