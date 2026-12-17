import { useLanguage } from "@/contexts/LanguageContext"

export default function LocalizedText({ source }: { source: string }) {
  const { tText } = useLanguage()

  return tText(source)
}
