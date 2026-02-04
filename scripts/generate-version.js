#!/usr/bin/env node
import { execSync } from 'child_process'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

/**
 * 生成版本資訊檔案
 * @param {string} outputDir - 輸出路徑，預設為根目錄
 */
function generateVersionFile(outputDir = process.cwd()) {
  try {
    // 獲取建置時間
    const buildTime = new Date()
      .toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Taipei',
      })
      .replace(/\//g, '/')

    // 獲取 Git 版本資訊
    let gitHash = 'unknown'
    let gitBranch = 'unknown'
    let gitTag = 'unknown'
    let gitAuthor = 'unknown'

    try {
      // 獲取 Git commit hash
      gitHash = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim()
    } catch (error) {
      console.warn('無法獲取 Git commit hash:', error.message)
    }

    try {
      // 獲取 Git 分支名稱
      gitBranch = execSync('git rev-parse --abbrev-ref HEAD', {
        encoding: 'utf8',
      }).trim()
    } catch (error) {
      console.warn('無法獲取 Git 分支名稱:', error.message)
    }

    try {
      // 獲取 Git tag (如果有的話)
      gitTag = execSync('git describe --tags --exact-match', {
        encoding: 'utf8',
      }).trim()
    } catch (error) {
      // 如果沒有 tag，嘗試獲取最近的 tag
      try {
        gitTag = execSync('git describe --tags', { encoding: 'utf8' }).trim()
      } catch (tagError) {
        gitTag = 'unknown'
      }
    }

    try {
      // 獲取 Git 作者資訊
      gitAuthor = execSync('git log -1 --pretty=format:"%an <%ae>"', {
        encoding: 'utf8',
      }).trim()
    } catch (error) {
      console.warn('無法獲取 Git 作者資訊:', error.message)
    }

    // 生成版本資訊內容
    const versionContent = `# 建置版本資訊
建置時間: ${buildTime}
Git Commit: ${gitHash}
Git 分支: ${gitBranch}
Git Tag: ${gitTag}
Git 作者: ${gitAuthor}
建置環境: ${process.env.NODE_ENV || 'production'}
`

    // 寫入 version.txt 檔案到指定目錄
    const versionFilePath = join(outputDir, 'version.txt')
    // 使用 UTF-8 BOM 編碼確保瀏覽器能正確顯示中文
    const bom = '\uFEFF'
    writeFileSync(versionFilePath, bom + versionContent, 'utf8')

    console.log('✅ 版本資訊檔案已生成:', versionFilePath)
    console.log('📋 版本資訊:')
    console.log(versionContent)
  } catch (error) {
    console.error('❌ 生成版本資訊檔案時發生錯誤:', error.message)
    process.exit(1)
  }
}

// 執行生成版本檔案
// 檢查是否有指定輸出路徑參數
const outputDir = process.argv[2] || process.cwd()
generateVersionFile(outputDir)
