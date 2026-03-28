import { useState, useMemo } from 'react'
import type { Template } from '../../features/templates/types'
import type { Style } from '../../features/styles/types'
import type { Material } from '../../features/materials/types'
import { useFakeAppStore } from '../../store/fake-app-store'
import { useMessages } from '../../i18n/use-locale'
import {
  X,
  ChevronRight,
  ChevronLeft,
  FileText,
  Sparkles,
  Library,
  Search,
  Check,
  Loader2,
  Wand2
} from 'lucide-react'

type ProjectWizardProps = {
  onCreate: (input: {
    name: string
    description?: string
    templateId: string | null
    styleId: string | null
    materialIds: string[]
    keywords: string
  }) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function ProjectWizard({
  onCreate,
  open: controlledOpen,
  onOpenChange
}: ProjectWizardProps) {
  const messages = useMessages()
  const [internalOpen, setInternalOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)

  // Form data
  const [name, setName] = useState('')
  const [templateId, setTemplateId] = useState<string>('')
  const [styleId, setStyleId] = useState<string>('')
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [keywords, setKeywords] = useState('')
  const [materialQuery, setMaterialQuery] = useState('')

  const { templates, styles, materials, searchMaterials } = useFakeAppStore()

  const wizardSteps = [
    { id: 'template', title: messages.common.wizard.selectTemplate, icon: FileText },
    { id: 'style', title: messages.common.wizard.selectStyle, icon: Sparkles },
    { id: 'materials', title: messages.common.wizard.selectMaterials, icon: Library },
    { id: 'keywords', title: messages.common.wizard.enterKeywords, icon: Search },
    { id: 'generate', title: messages.common.wizard.generateDraft, icon: Wand2 },
  ]
  
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen
  const setOpen = isControlled ? onOpenChange! : setInternalOpen
  
  // Filtered materials based on search
  const filteredMaterials = useMemo(() => {
    if (!materialQuery.trim()) return materials.filter(m => m.content)
    return searchMaterials(materialQuery).map(r => ({
      id: r.id,
      title: r.title,
      content: r.snippet,
      extractionStatus: 'completed' as const
    }))
  }, [materialQuery, materials, searchMaterials])
  
  const selectedTemplate = templates.find(t => t.id === templateId)
  const selectedStyle = styles.find(s => s.id === styleId)
  
  const handleNext = () => {
    if (currentStep < wizardSteps.length - 1) {
      setCurrentStep(curr => curr + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1)
    }
  }

  const handleGenerate = async () => {
    setIsGenerating(true)

    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    onCreate({
      name: name.trim() || messages.common.wizard.untitledDocument,
      description: keywords,
      templateId: templateId || null,
      styleId: styleId || null,
      materialIds: selectedMaterials,
      keywords,
    })
    
    // Reset and close
    setName('')
    setTemplateId('')
    setStyleId('')
    setSelectedMaterials([])
    setKeywords('')
    setMaterialQuery('')
    setCurrentStep(0)
    setIsGenerating(false)
    setOpen(false)
  }
  
  const toggleMaterial = (id: string) => {
    setSelectedMaterials(prev => 
      prev.includes(id) 
        ? prev.filter(m => m !== id)
        : [...prev, id]
    )
  }
  
  const canProceed = () => {
    switch (currentStep) {
      case 0: return !!templateId
      case 1: return !!styleId
      case 2: return true // Materials are optional
      case 3: return keywords.trim().length > 0
      case 4: return true
      default: return false
    }
  }
  
  if (!isOpen) return null

  const CurrentStepIcon = wizardSteps[currentStep].icon

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
        onClick={() => !isGenerating && setOpen(false)}
      />

      {/* Wizard Container */}
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-xl shadow-hover overflow-hidden animate-scale-in">
        {/* Header with Step Indicator */}
        <div className="border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                <CurrentStepIcon className="w-4 h-4 text-accent" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">{wizardSteps[currentStep].title}</h2>
                <p className="text-xs text-muted-foreground">{messages.common.wizard.step} {currentStep + 1} / {wizardSteps.length}</p>
              </div>
            </div>
            {!isGenerating && (
              <button 
                onClick={() => setOpen(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="flex h-1 bg-muted">
            {wizardSteps.map((_, idx) => (
              <div
                key={idx}
                className={`flex-1 transition-colors duration-300 ${
                  idx <= currentStep ? 'bg-accent' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 min-h-[320px]">
          {/* Step 1: Template Selection */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{messages.common.wizard.chooseTemplateHint}</p>
              <div className="grid gap-3">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setTemplateId(template.id)}
                    className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all ${
                      templateId === template.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-foreground/20 hover:bg-muted/50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      templateId === template.id ? 'bg-accent/10' : 'bg-muted'
                    }`}>
                      <FileText className={`w-5 h-5 ${templateId === template.id ? 'text-accent' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{template.title}</h3>
                        {templateId === template.id && (
                          <Check className="w-4 h-4 text-accent" />
                        )}
                      </div>
                      {template.description && (
                        <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                      )}
                      <div 
                        className="text-xs text-muted-foreground mt-2 line-clamp-2 prose prose-sm"
                        dangerouslySetInnerHTML={{ __html: template.body }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Step 2: Style Selection */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{messages.common.wizard.chooseStyleHint}</p>
              <div className="grid gap-3">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setStyleId(style.id)}
                    className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all ${
                      styleId === style.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-foreground/20 hover:bg-muted/50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      styleId === style.id ? 'bg-accent/10' : 'bg-muted'
                    }`}>
                      <Sparkles className={`w-5 h-5 ${styleId === style.id ? 'text-accent' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{style.title}</h3>
                        {styleId === style.id && (
                          <Check className="w-4 h-4 text-accent" />
                        )}
                      </div>
                      {style.description && (
                        <p className="text-sm text-muted-foreground mt-1">{style.description}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-2 bg-muted/50 rounded-lg p-2">
                        {style.guidance}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Step 3: Material Selection */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{messages.common.wizard.searchMaterialsHint}</p>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={materialQuery}
                  onChange={(e) => setMaterialQuery(e.target.value)}
                  placeholder={messages.common.wizard.searchKnowledgeBase}
                  className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>

              {/* Materials List */}
              <div className="space-y-2 max-h-[200px] overflow-y-auto scrollbar-thin">
                {filteredMaterials.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">{messages.common.wizard.noMaterialsFound}</p>
                ) : (
                  filteredMaterials.map((material) => (
                    <button
                      key={material.id}
                      onClick={() => toggleMaterial(material.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${
                        selectedMaterials.includes(material.id)
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:bg-muted/50'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        selectedMaterials.includes(material.id) ? 'bg-accent border-accent' : 'border-border'
                      }`}>
                        {selectedMaterials.includes(material.id) && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground">{material.title}</p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {material.content?.substring(0, 100)}...
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
              
              {selectedMaterials.length > 0 && (
                <p className="text-xs text-accent">{messages.common.wizard.selectedMaterials} {selectedMaterials.length}</p>
              )}
            </div>
          )}
          
          {/* Step 4: Keywords */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{messages.common.wizard.enterKeywordsHint}</p>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.wizard.documentTitle}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={messages.common.wizard.documentTitlePlaceholder}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.wizard.keywords}</label>
                <textarea
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder={messages.common.wizard.keywordsPlaceholder}
                  rows={4}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                />
                <p className="text-xs text-muted-foreground">{messages.common.wizard.keywordsHint}</p>
              </div>
            </div>
          )}
          
          {/* Step 5: Generate */}
          {currentStep === 4 && (
            <div className="flex flex-col items-center justify-center h-full py-8 text-center">
              {isGenerating ? (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto animate-pulse">
                    <Loader2 className="w-8 h-8 text-accent animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{messages.common.wizard.generating}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{messages.common.wizard.generatingHint}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto">
                    <Wand2 className="w-8 h-8 text-accent" />
                  </div>

                  <div>
                    <h3 className="font-medium text-foreground">{messages.common.wizard.ready}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{messages.common.wizard.readyHint}</p>
                  </div>

                  {/* Summary */}
                  <div className="bg-muted/50 rounded-xl p-4 text-left space-y-2 max-w-sm mx-auto">
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{messages.common.wizard.selectTemplate}:</span>
                      <span className="text-foreground font-medium">{selectedTemplate?.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Sparkles className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{messages.common.wizard.selectStyle}:</span>
                      <span className="text-foreground font-medium">{selectedStyle?.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Library className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{messages.common.wizard.selectMaterials}:</span>
                      <span className="text-foreground font-medium">{selectedMaterials.length}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Search className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{messages.common.wizard.keywords}:</span>
                      <span className="text-foreground font-medium truncate">{keywords}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Footer Navigation */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/30">
          <button
            onClick={handleBack}
            disabled={currentStep === 0 || isGenerating}
            className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            {messages.common.wizard.previous}
          </button>

          {currentStep < wizardSteps.length - 1 ? (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-background bg-foreground hover:bg-foreground/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {messages.common.wizard.next}
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-accent hover:bg-accent/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {messages.common.wizard.generatingInProgress}
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  {messages.common.wizard.generatingDraft}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
