#!/usr/bin/env node

import { mkdir, readdir, readFile, rm, writeFile } from 'fs/promises'
import { tmpdir } from 'os'
import { basename, join } from 'path'
import { spawn } from 'child_process'

interface IconMapping {
  iconDefinitions: Record<string, { iconPath: string }>
  file: string
  folder: string
  folderExpanded: string
  fileExtensions: Record<string, string>
  fileNames: Record<string, string>
  folderNames: Record<string, string>
  folderNamesExpanded?: Record<string, string>
}

const REPO_URL =
  'https://github.com/material-extensions/vscode-material-icon-theme.git'
const OUTPUT_DIR = './src/icons'
const MAPPING_FILE = './src/fileIconMapping.ts'

async function cloneRepository(): Promise<string> {
  console.log('📥 Cloning Material Icon Theme repository...')

  // Create temporary directory
  const tempDir = join(tmpdir(), `material-icons-${Date.now()}`)
  await mkdir(tempDir, { recursive: true })

  // Clone the repository
  const proc = spawn('git', ['clone', '--depth', '1', REPO_URL, tempDir], {
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  return new Promise((resolve, reject) => {
    let stderr = ''

    proc.stderr?.on('data', data => {
      stderr += data.toString()
    })

    proc.on('close', code => {
      if (code !== 0) {
        reject(new Error(`Failed to clone repository: ${stderr}`))
      } else {
        console.log(`✅ Repository cloned to ${tempDir}`)
        resolve(tempDir)
      }
    })
  })
}

async function generateIconComponents(iconsSourceDir: string) {
  console.log('🎨 Generating file icon components...')

  // Ensure output directory exists
  await mkdir(OUTPUT_DIR, { recursive: true })

  // Read all SVG files
  const svgFiles = await readdir(iconsSourceDir)
  const svgIcons = svgFiles.filter(file => file.endsWith('.svg'))

  // Generate React components for each icon
  const componentExports: string[] = []
  const generatedIcons: string[] = []

  for (const svgFile of svgIcons) {
    const iconName = basename(svgFile, '.svg')
    const componentName = toPascalCase(iconName)

    // Read SVG content
    const svgContent = await readFile(join(iconsSourceDir, svgFile), 'utf-8')

    // Convert SVG to React component
    const component = generateReactComponent(componentName, svgContent)

    // Write component file
    await writeFile(join(OUTPUT_DIR, `${componentName}.tsx`), component)

    componentExports.push(
      `export { ${componentName} } from './${componentName}'`
    )

    // Track generated icons for mapping
    generatedIcons.push(componentName)

    console.log(`✅ Generated ${componentName}.tsx`)
  }

  // Generate index file
  const indexContent = componentExports.join('\n') + '\n'
  await writeFile(join(OUTPUT_DIR, 'index.ts'), indexContent)

  console.log(`🎯 Generated ${svgIcons.length} icon components`)

  return generatedIcons
}

function generateReactComponent(
  componentName: string,
  svgContent: string
): string {
  // Special handling for React icon
  if (componentName === 'React') {
    componentName = 'ReactIcon'
  }

  // Clean up SVG content for React
  let cleanSvg = svgContent
    .replace(/class=/g, 'className=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/stop-color=/g, 'stopColor=')
    .replace(/xml:space=/g, 'xmlSpace=')
    .replace(/xmlns:xlink="[^"]*"/g, '') // Remove xmlns:xlink
    .replace(/<svg[^>]*>/, match =>
      match.replace(/width="[^"]*"/, '').replace(/height="[^"]*"/, '')
    )

  // Remove any existing className attributes from the SVG tag to avoid duplicates
  cleanSvg = cleanSvg.replace(/<svg([^>]*)>/, (_match, attributes) => {
    const cleanAttributes = attributes
      .replace(/className="[^"]*"/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    return `<svg${cleanAttributes ? ' ' + cleanAttributes : ''}>`
  })

  // Remove problematic class attributes that aren't valid Tailwind classes
  cleanSvg = cleanSvg
    .replace(/className="prefix__prefix__[^"]*"/g, '')
    .replace(/className="cls-\d+"/g, '')
    .replace(/className="color[a-f0-9]+"/g, '')
    .replace(/className="svgShape"/g, '')

  return `import * as React from "react";

export function ${componentName}(props: React.SVGProps<SVGSVGElement>) {
  return (
    ${cleanSvg.replace('<svg', `<svg width={16} height={16} {...props} className="@${componentName}"`)}
  )
}
`
}

function toPascalCase(str: string): string {
  let result = str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')

  // If the component name starts with a number, prefix it with 'Icon'
  if (/^\d/.test(result)) {
    result = 'Icon' + result
  }

  return result
}

// Generate the file mapping configuration
async function generateFileMapping(generatedIcons: string[]) {
  console.log('🗺️  Generating file icon mapping...')

  // Helper function to find icon by name (case-insensitive)
  const findIcon = (name: string): string => {
    const variations = [
      name,
      name.charAt(0).toUpperCase() + name.slice(1).toLowerCase(),
      name.toUpperCase(),
      name.toLowerCase(),
      `${name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()}Icon`,
      `Icon${name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()}`,
    ]

    for (const variation of variations) {
      if (generatedIcons.includes(variation)) {
        return variation
      }
    }
    return 'Document' // fallback
  }

  const mapping: IconMapping = {
    iconDefinitions: {
      // Default icons
      file: { iconPath: 'Document' },
      folder: { iconPath: 'FolderBase' },
      'folder-open': { iconPath: 'FolderBaseOpen' },

      // Programming languages
      javascript: { iconPath: findIcon('javascript') },
      typescript: { iconPath: findIcon('typescript') },
      python: { iconPath: findIcon('python') },
      java: { iconPath: findIcon('java') },
      csharp: { iconPath: findIcon('csharp') },
      cpp: { iconPath: findIcon('cpp') },
      c: { iconPath: findIcon('c') },
      go: { iconPath: findIcon('go') },
      rust: { iconPath: findIcon('rust') },
      php: { iconPath: findIcon('php') },
      ruby: { iconPath: findIcon('ruby') },
      kotlin: { iconPath: findIcon('kotlin') },
      swift: { iconPath: findIcon('swift') },
      dart: { iconPath: findIcon('dart') },
      scala: { iconPath: findIcon('scala') },
      haskell: { iconPath: findIcon('haskell') },
      lua: { iconPath: findIcon('lua') },
      r: { iconPath: findIcon('r') },

      // Web technologies
      html: { iconPath: findIcon('html') },
      css: { iconPath: findIcon('css') },
      scss: { iconPath: findIcon('sass') },
      sass: { iconPath: findIcon('sass') },
      less: { iconPath: findIcon('less') },
      stylus: { iconPath: findIcon('stylus') },
      json: { iconPath: findIcon('json') },
      xml: { iconPath: findIcon('xml') },
      yaml: { iconPath: findIcon('yaml') },
      toml: { iconPath: findIcon('toml') },

      // Frameworks & Libraries
      react: { iconPath: 'ReactIcon' },
      vue: { iconPath: findIcon('vue') },
      angular: { iconPath: findIcon('angular') },
      svelte: { iconPath: findIcon('svelte') },
      next: { iconPath: findIcon('next') },
      nuxt: { iconPath: findIcon('nuxt') },
      gatsby: { iconPath: findIcon('gatsby') },
      astro: { iconPath: findIcon('astro') },

      // Build tools & configs
      webpack: { iconPath: findIcon('webpack') },
      vite: { iconPath: findIcon('vite') },
      rollup: { iconPath: findIcon('rollup') },
      parcel: { iconPath: findIcon('parcel') },
      babel: { iconPath: findIcon('babel') },
      eslint: { iconPath: findIcon('eslint') },
      prettier: { iconPath: findIcon('prettier') },
      jest: { iconPath: findIcon('jest') },
      vitest: { iconPath: findIcon('vitest') },

      // Package managers
      npm: { iconPath: findIcon('npm') },
      yarn: { iconPath: findIcon('yarn') },
      pnpm: { iconPath: findIcon('pnpm') },
      bun: { iconPath: findIcon('bun') },

      // Version control
      git: { iconPath: findIcon('git') },
      github: { iconPath: findIcon('github') },
      gitlab: { iconPath: findIcon('gitlab') },

      // Documentation
      markdown: { iconPath: findIcon('markdown') },
      readme: { iconPath: findIcon('readme') },
      license: { iconPath: findIcon('license') },

      // Database
      database: { iconPath: findIcon('database') },
      sql: { iconPath: findIcon('database') },

      // Docker & DevOps
      docker: { iconPath: findIcon('docker') },
      kubernetes: { iconPath: findIcon('kubernetes') },
      terraform: { iconPath: findIcon('terraform') },

      // Folders
      'folder-src': { iconPath: 'FolderSrc' },
      'folder-test': { iconPath: 'FolderTest' },
      'folder-docs': { iconPath: 'FolderDocs' },
      'folder-assets': { iconPath: findIcon('folderassets') },
      'folder-components': { iconPath: 'FolderComponents' },
      'folder-utils': { iconPath: 'FolderUtils' },
      'folder-hooks': { iconPath: findIcon('folderhooks') },
      'folder-api': { iconPath: 'FolderApi' },
      'folder-config': { iconPath: 'FolderConfig' },
      'folder-node': { iconPath: 'FolderNode' },
    },

    file: 'file',
    folder: 'folder',
    folderExpanded: 'folder-open',

    fileExtensions: {
      // JavaScript & TypeScript
      js: 'javascript',
      jsx: 'react',
      ts: 'typescript',
      tsx: 'react',
      mjs: 'javascript',
      cjs: 'javascript',

      // Python
      py: 'python',
      pyw: 'python',
      pyx: 'python',

      // Web
      html: 'html',
      htm: 'html',
      css: 'css',
      scss: 'scss',
      sass: 'scss',
      less: 'less',

      // Data formats
      json: 'json',
      json5: 'json',
      jsonc: 'json',
      xml: 'xml',
      yaml: 'yaml',
      yml: 'yaml',
      toml: 'yaml',

      // Documentation
      md: 'markdown',
      mdx: 'markdown',
      rst: 'markdown',

      // Other languages
      java: 'java',
      kt: 'kotlin',
      kts: 'kotlin',
      cs: 'csharp',
      cpp: 'cpp',
      cxx: 'cpp',
      cc: 'cpp',
      c: 'c',
      h: 'c',
      hpp: 'cpp',
      go: 'go',
      rs: 'rust',
      php: 'php',
      rb: 'ruby',
      swift: 'swift',
      dart: 'dart',
      scala: 'scala',
      hs: 'haskell',
      lua: 'lua',
      r: 'r',
      vue: 'vue',
      svelte: 'svelte',

      // Additional web extensions
      astro: 'astro',

      // Config files
      ini: 'yaml',
      conf: 'yaml',

      // Database
      sql: 'database',
      sqlite: 'database',
      db: 'database',

      // Docker
      dockerfile: 'docker',
    },

    fileNames: {
      // Package managers
      'package.json': 'npm',
      'package-lock.json': 'npm',
      'yarn.lock': 'yarn',
      'pnpm-lock.yaml': 'pnpm',
      'bun.lockb': 'npm',

      // Build tools
      'webpack.config.js': 'webpack',
      'vite.config.ts': 'vite',
      'vite.config.js': 'vite',
      'rollup.config.js': 'rollup',
      '.babelrc': 'babel',
      'babel.config.js': 'babel',

      // Linting & formatting
      '.eslintrc.js': 'eslint',
      '.eslintrc.json': 'eslint',
      'eslint.config.js': 'eslint',
      '.prettierrc': 'prettier',
      'prettier.config.js': 'prettier',

      // Version control
      '.gitignore': 'git',
      '.gitattributes': 'git',
      '.gitmodules': 'git',

      // Documentation
      'README.md': 'readme',
      'README.txt': 'readme',
      LICENSE: 'license',
      'LICENSE.md': 'license',
      'CHANGELOG.md': 'markdown',

      // TypeScript
      'tsconfig.json': 'typescript',
      'tsconfig.node.json': 'typescript',

      // Environment
      '.env': 'yaml',
      '.env.local': 'yaml',
      '.env.development': 'yaml',
      '.env.production': 'yaml',

      // Docker
      Dockerfile: 'docker',
      'docker-compose.yml': 'docker',
      'docker-compose.yaml': 'docker',

      // CI/CD
      '.github': 'github',
      '.gitlab-ci.yml': 'gitlab',

      // More configs
      'next.config.js': 'next',
      'nuxt.config.js': 'nuxt',
      'astro.config.mjs': 'astro',
      'jest.config.js': 'jest',
      'vitest.config.ts': 'vitest',
    },

    folderNames: {
      // Source folders
      src: 'folder-src',
      source: 'folder-src',
      lib: 'folder-src',

      // Test folders
      test: 'folder-test',
      tests: 'folder-test',
      __tests__: 'folder-test',
      spec: 'folder-test',
      specs: 'folder-test',

      // Documentation
      docs: 'folder-docs',
      doc: 'folder-docs',
      documentation: 'folder-docs',

      // Assets
      assets: 'folder-assets',
      static: 'folder-assets',
      public: 'folder-assets',
      images: 'folder-assets',
      img: 'folder-assets',

      // Components
      components: 'folder-components',
      component: 'folder-components',

      // Utilities
      utils: 'folder-utils',
      utilities: 'folder-utils',
      helpers: 'folder-utils',

      // Hooks
      hooks: 'folder-hooks',
      hook: 'folder-hooks',

      // API
      api: 'folder-api',
      apis: 'folder-api',
      services: 'folder-api',
      service: 'folder-api',

      // Config
      config: 'folder-config',
      configs: 'folder-config',
      configuration: 'folder-config',

      // Dependencies
      node_modules: 'folder-node',
      '.git': 'git',
    },
  }

  const mappingContent = `// Auto-generated file icon mapping
// Based on VSCode Material Icon Theme patterns

export interface IconDefinition {
  iconPath: string
}

export interface FileIconMapping {
  iconDefinitions: Record<string, IconDefinition>
  file: string
  folder: string
  folderExpanded: string
  fileExtensions: Record<string, string>
  fileNames: Record<string, string>
  folderNames: Record<string, string>
  folderNamesExpanded?: Record<string, string>
}

export const fileIconMapping: FileIconMapping = ${JSON.stringify(mapping, null, 2)}

// Helper function to get icon for a file
export function getFileIcon(fileName: string): string {
  const mapping = fileIconMapping
  
  // Check exact file name match first
  if (mapping.fileNames[fileName]) {
    return mapping.iconDefinitions[mapping.fileNames[fileName]]?.iconPath || mapping.file
  }
  
  // Check file extension
  const ext = fileName.split('.').pop()?.toLowerCase()
  if (ext && mapping.fileExtensions[ext]) {
    return mapping.iconDefinitions[mapping.fileExtensions[ext]]?.iconPath || mapping.file
  }
  
  // Default file icon
  return mapping.iconDefinitions[mapping.file]?.iconPath || 'FileIcon'
}

// Helper function to get icon for a folder
export function getFolderIcon(folderName: string, isExpanded = false): string {
  const mapping = fileIconMapping
  
  // Check folder name match
  if (mapping.folderNames[folderName]) {
    const iconKey = isExpanded && mapping.folderNamesExpanded?.[folderName] 
      ? mapping.folderNamesExpanded[folderName]
      : mapping.folderNames[folderName]
    return mapping.iconDefinitions[iconKey]?.iconPath || (isExpanded ? mapping.folderExpanded : mapping.folder)
  }
  
  // Default folder icon
  const defaultKey = isExpanded ? mapping.folderExpanded : mapping.folder
  return mapping.iconDefinitions[defaultKey]?.iconPath || (isExpanded ? 'FolderOpenIcon' : 'FolderIcon')
}
`

  await writeFile(MAPPING_FILE, mappingContent)
  console.log('✅ Generated file icon mapping')
}

async function cleanupTempDir(tempDir: string) {
  try {
    console.log('🧹 Cleaning up temporary directory...')
    await rm(tempDir, { recursive: true, force: true })
    console.log('✅ Temporary directory cleaned up')
  } catch (error) {
    console.warn(`⚠️  Failed to cleanup temp directory: ${String(error)}`)
  }
}

// Main execution
async function main() {
  let tempDir: string | null = null

  try {
    // Clone repository to temp directory
    tempDir = await cloneRepository()

    // Find the icons directory in the cloned repository
    const iconsSourceDir = join(tempDir, 'icons')

    // Generate components and mapping
    const generatedIcons = await generateIconComponents(iconsSourceDir)
    await generateFileMapping(generatedIcons)

    console.log('🎉 File icon system generated successfully!')
    console.log('\n📝 Usage:')
    console.log('import { FileIcon } from "react-material-vscode-icons"')
    console.log(
      'import { getFileIcon, getFolderIcon } from "react-material-vscode-icons"'
    )
  } catch (error) {
    console.error('❌ Error generating file icons:', error)
    process.exit(1)
  } finally {
    // Always cleanup temp directory
    if (tempDir) {
      await cleanupTempDir(tempDir)
    }
  }
}

if (require.main === module) {
  main()
}

export { main as generateIcons }
