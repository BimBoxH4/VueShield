<div align="center">
  <img src="icons/icon.svg" alt="VueShield Logo" width="200" height="200">
</div>

# VueShield

![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Browser](https://img.shields.io/badge/browser-Chrome%20%7C%20Firefox%20%7C%20Edge-orange)

A powerful browser extension for security testing and penetration testing of Vue.js applications.

[English](#english) | [中文](#中文)

---

## English

### ⚠️ Disclaimer

**For authorized security testing and penetration testing only.**

- Use only on applications you own or have explicit permission to test
- Intended for red team operations, vulnerability research, and security assessments
- Unauthorized use may violate laws and regulations
- The authors are not responsible for misuse of this tool

### ✨ Features

#### Core Functionality
- 🔍 **Automatic Vue Detection** - Detects Vue 2.x and 3.x applications
- 🛣️ **Router Analysis** - Extracts complete route tables including hidden routes
- 🔓 **Guard Bypass** - Clears router guards (beforeEach, beforeResolve, afterEach)
- 🔐 **Auth Bypass** - Modifies route meta auth fields to bypass frontend authentication
- 📍 **Base Path Detection** - Intelligently detects router base paths
- 🌐 **URL Generation** - Generates full URLs for all discovered routes

#### Enhanced Features (v2.0)
- 🎨 **Multiple Themes** - Light, Dark, Blue, and Purple themes
- 🌍 **Internationalization** - English and Chinese language support
- 💾 **Save Results** - Export analysis results to JSON
- 🔔 **Badge Notifications** - Red dot indicator when Vue is detected
- ⚡ **Auto-Detection** - Automatically scans pages on load
- 📋 **Enhanced Copy** - Copy individual URLs or all at once
- 🎯 **Modern UI** - Clean, responsive interface with better readability
- 🦊 **Cross-Browser** - Compatible with Chrome, Firefox, Edge, Brave, Opera

### 🚀 Installation

#### Chrome/Edge/Brave

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked"
5. Select the VueShield directory

#### Firefox

1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on"
4. Select the `manifest.json` file from the VueShield directory

### 📖 Usage

1. **Navigate** to a Vue.js application
2. **Click** the VueShield extension icon
3. **Wait** for automatic detection (red dot appears if Vue is found)
4. **View** the analysis results and discovered routes
5. **Copy** or **Open** URLs to test for unauthorized access

#### Settings
- Click the **settings icon** (⚙️) to change theme or language
- Choose from 4 themes: Light, Dark, Blue, Purple
- Switch between English and Chinese (中文)

#### Save Results
- Click the **save icon** (💾) to export results as JSON

### 🔧 Browser Compatibility

- **Chrome**: Version 109+
- **Firefox**: Version 109+
- **Edge**: Version 109+
- **Brave**: Version 109+
- **Opera**: Version 95+

### 📁 Project Structure

```
VueShield/
├── manifest.json          # Extension configuration
├── background.js          # Service worker for badge notifications
├── content.js            # Content script bridge
├── detector.js           # Core detection engine
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic and features
├── icons/                # Extension icons
├── _locales/             # Internationalization
│   ├── en/
│   └── zh_CN/
└── LICENSE               # MIT License
```

### 🙏 Acknowledgments

Inspired by the original VueCrack project and enhanced with modern features.

---

## 中文

### ⚠️ 免责声明

**仅用于授权的安全测试和渗透测试。**

- 仅在您拥有或已获得明确授权的应用程序上使用
- 用于红队行动、漏洞研究和安全评估
- 未经授权使用可能违反法律法规
- 作者不对工具的滥用负责

### ✨ 功能特性

#### 核心功能
- 🔍 **自动检测Vue** - 检测Vue 2.x和3.x应用
- 🛣️ **路由分析** - 提取完整路由表，包括隐藏路由
- 🔓 **守卫绕过** - 清除路由守卫（beforeEach、beforeResolve、afterEach）
- 🔐 **鉴权绕过** - 修改路由元信息auth字段绕过前端鉴权
- 📍 **基础路径检测** - 智能检测路由基础路径
- 🌐 **URL生成** - 为所有发现的路由生成完整URL

#### 增强功能 (v2.0)
- 🎨 **多主题** - 浅色、深色、蓝色和紫色主题
- 🌍 **国际化** - 支持英文和中文
- 💾 **保存结果** - 导出分析结果为JSON
- 🔔 **徽章通知** - 检测到Vue时显示红点
- ⚡ **自动检测** - 页面加载时自动扫描
- 📋 **增强复制** - 复制单个或所有URL
- 🎯 **现代UI** - 简洁、响应式界面，更易阅读
- 🦊 **跨浏览器** - 兼容Chrome、Firefox、Edge、Brave、Opera

### 🚀 安装方法

#### Chrome/Edge/Brave

1. 下载或克隆此仓库
2. 打开Chrome，访问 `chrome://extensions/`
3. 启用右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择VueShield目录

#### Firefox

1. 下载或克隆此仓库
2. 打开Firefox，访问 `about:debugging#/runtime/this-firefox`
3. 点击"临时载入附加组件"
4. 选择VueShield目录中的 `manifest.json` 文件

### 📖 使用方法

1. **访问** Vue.js应用程序
2. **点击** VueShield扩展图标
3. **等待** 自动检测（检测到Vue时显示红点）
4. **查看** 分析结果和发现的路由
5. **复制** 或 **打开** URL以测试未授权访问

#### 设置
- 点击 **设置图标** (⚙️) 更改主题或语言
- 选择4种主题：浅色、深色、蓝色、紫色
- 在英文和中文之间切换

#### 保存结果
- 点击 **保存图标** (💾) 导出结果为JSON

### 🔧 浏览器兼容性

- **Chrome**: 109+
- **Firefox**: 109+
- **Edge**: 109+
- **Brave**: 109+
- **Opera**: 95+

### 📁 项目结构

```
VueShield/
├── manifest.json          # 扩展配置
├── background.js          # 后台服务
├── content.js            # 内容脚本
├── detector.js           # 检测引擎
├── popup.html            # 弹窗界面
├── popup.js              # 弹窗逻辑
├── icons/                # 图标
├── _locales/             # 国际化
│   ├── en/
│   └── zh_CN/
└── LICENSE               # MIT许可证
```

### 🙏 致谢

受原始VueCrack项目启发，并增强了现代化功能。

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

---

**Remember: Use responsibly and ethically. Always obtain proper authorization before testing.**

**请记住：负责任和道德地使用。测试前务必获得适当授权。**
