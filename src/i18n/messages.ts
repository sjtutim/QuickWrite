export const DEFAULT_LOCALE = 'zh-CN' as const

export type Locale = typeof DEFAULT_LOCALE | 'en-US'

export type Messages = {
  appName: string
  shellTitle: string
  nav: {
    primary: string
    projects: string
    materials: string
    templates: string
    styles: string
  }
  common: {
    create: string
    retry: string
    chooseFiles: string
    noCategory: string
    category: string
    richTextEditor: string
    newProject: string
    settings: string
  }
  pages: {
    projects: {
      eyebrow: string
      title: string
      empty: string
      sampleName: string
      sampleDescription: string
      sampleTemplate: string
      sampleStyle: string
      newProject: string
      projectName: string
      description: string
    }
    materials: {
      eyebrow: string
      title: string
      empty: string
      importTitle: string
      importHint: string
      searchResults: string
      sampleSearchSnippet: string
    }
    templates: {
      eyebrow: string
      title: string
      empty: string
      sampleTitle: string
      sampleDescription: string
    }
    styles: {
      eyebrow: string
      title: string
      empty: string
      sampleTitle: string
      sampleDescription: string
      sampleGuidance: string
      sampleExample: string
    }
    workspace: {
      eyebrow: string
      title: string
      styleGuidance: string
      referenceMaterials: string
      sampleEditorHtml: string
      sampleStyleTitle: string
      sampleStyleGuidance: string
      sampleSearchSnippet: string
    }
    settings: {
      title: string
      apiSettings: string
      baseUrl: string
      apiKey: string
      model: string
      save: string
      saveSuccess: string
      saveFailed: string
      loading: string
      loadFailed: string
    }
  }
  materialStatus: Record<string, string>
}

export const messagesByLocale: Record<Locale, Messages> = {
  'zh-CN': {
    appName: '快写',
    shellTitle: '本地 AI 辅助写作工作台',
    nav: {
      primary: '主导航',
      projects: '项目',
      materials: '素材库',
      templates: '模板',
      styles: '风格库',
    },
    common: {
      create: '创建',
      retry: '重试',
      chooseFiles: '选择文件',
      noCategory: '无分类',
      category: '分类',
      richTextEditor: '富文本编辑器',
      newProject: '新建项目',
      settings: '设置',
    },
    pages: {
      projects: {
        eyebrow: '项目',
        title: '按写作目标组织内容',
        empty: '暂时还没有项目。',
        sampleName: '活动稿件',
        sampleDescription: '第二季度发布素材',
        sampleTemplate: '新闻稿模板',
        sampleStyle: '正式商务风格',
        newProject: '新建项目',
        projectName: '项目名称',
        description: '项目描述',
      },
      materials: {
        eyebrow: '素材库',
        title: '管理可检索的本地参考素材',
        empty: '暂时还没有素材。',
        importTitle: '导入素材',
        importHint: '导入 PDF、Word 和图片，构建本地参考库。',
        searchResults: '搜索结果',
        sampleSearchSnippet: '上海活动策划与场地说明',
      },
      templates: {
        eyebrow: '模板',
        title: '可复用的写作结构',
        empty: '暂时还没有模板。',
        sampleTitle: '新闻稿模板',
        sampleDescription: '适用于产品发布和公告通知。',
      },
      styles: {
        eyebrow: '风格库',
        title: '可复用的写作风格',
        empty: '暂时还没有风格。',
        sampleTitle: '正式商务风格',
        sampleDescription: '语气克制、专业、正式。',
        sampleGuidance: '使用正式、简洁的表达方式。',
        sampleExample: '我们很高兴地宣布……',
      },
      workspace: {
        eyebrow: '写作工作区',
        title: '项目',
        styleGuidance: '风格指引',
        referenceMaterials: '参考素材',
        sampleEditorHtml: '<p>开篇内容</p>',
        sampleStyleTitle: '正式商务风格',
        sampleStyleGuidance: '使用正式、简洁的表达方式。',
        sampleSearchSnippet: '上海活动策划说明',
      },
      settings: {
        title: '设置',
        apiSettings: 'API 配置',
        baseUrl: 'Base URL',
        apiKey: 'API Key',
        model: '模型',
        save: '保存',
        saveSuccess: '保存成功',
        saveFailed: '保存失败',
        loading: '加载中...',
        loadFailed: '加载配置失败',
      },
    },
    materialStatus: {
      pending: '待处理',
      processing: '处理中',
      succeeded: '已完成',
      failed: '失败',
    },
  },
  'en-US': {
    appName: '快写',
    shellTitle: 'Local AI-assisted writing workspace',
    nav: {
      primary: 'Primary',
      projects: 'Projects',
      materials: 'Materials',
      templates: 'Templates',
      styles: 'Styles',
    },
    common: {
      create: 'Create',
      retry: 'Retry',
      chooseFiles: 'Choose Files',
      noCategory: 'No category',
      category: 'Category',
      richTextEditor: 'Rich text editor',
      newProject: 'New Project',
      settings: 'Settings',
    },
    pages: {
      projects: {
        eyebrow: 'Projects',
        title: 'Organize writing by delivery goal',
        empty: 'No projects yet.',
        sampleName: 'Campaign Draft',
        sampleDescription: 'Q2 launch materials',
        sampleTemplate: 'Press Release',
        sampleStyle: 'Formal Business',
        newProject: 'New Project',
        projectName: 'Project Name',
        description: 'Description',
      },
      materials: {
        eyebrow: 'Materials',
        title: 'Reference library with local extraction status',
        empty: 'No materials yet.',
        importTitle: 'Import Material',
        importHint: 'Import PDF, Word, and image files into the reference library.',
        searchResults: 'Search Results',
        sampleSearchSnippet: 'Shanghai event planning and venue notes',
      },
      templates: {
        eyebrow: 'Templates',
        title: 'Reusable writing structures',
        empty: 'No templates yet.',
        sampleTitle: 'Press Release',
        sampleDescription: 'A structured public announcement template.',
      },
      styles: {
        eyebrow: 'Styles',
        title: 'Reusable writing voices',
        empty: 'No styles yet.',
        sampleTitle: 'Formal Business',
        sampleDescription: 'Reserved and professional tone.',
        sampleGuidance: 'Use formal and concise language.',
        sampleExample: 'We are pleased to announce...',
      },
      workspace: {
        eyebrow: 'Workspace',
        title: 'Project',
        styleGuidance: 'Style Guidance',
        referenceMaterials: 'Reference Materials',
        sampleEditorHtml: '<p>Intro</p>',
        sampleStyleTitle: 'Formal Business',
        sampleStyleGuidance: 'Use formal and concise language.',
        sampleSearchSnippet: 'Shanghai event planning notes',
      },
      settings: {
        title: 'Settings',
        apiSettings: 'API Configuration',
        baseUrl: 'Base URL',
        apiKey: 'API Key',
        model: 'Model',
        save: 'Save',
        saveSuccess: 'Saved successfully',
        saveFailed: 'Save failed',
        loading: 'Loading...',
        loadFailed: 'Failed to load configuration',
      },
    },
    materialStatus: {
      pending: 'pending',
      processing: 'processing',
      succeeded: 'succeeded',
      failed: 'failed',
    },
  },
}
