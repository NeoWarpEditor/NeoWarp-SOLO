const settings = require('./settings');
const MigrateWindow = require('./windows/migrate');
const packageJSON = require('../package.json');

/**
 * NeoWarp SOLO 独立软件启动时不显示迁移窗口或各类提示弹窗，
 * 仅记录当前版本号后继续启动，保证打开后只出现唯一的 SOLO 窗口。
 * @returns {Promise<boolean>} true if the app should continue to launch
 */
const migrate = async () => {
  try {
    settings.dataVersion = MigrateWindow.LATEST_VERSION;
    settings.desktopVersion = packageJSON.version;
    settings.electronVersion = process.versions.electron;
    await settings.save();
  } catch (error) {
    console.error('Failed to record app version:', error);
  }
  return true;
};

module.exports = migrate;
