function recognitionAPI() {
  return window.SpeechRecognition || window.webkitSpeechRecognition
}

export function supportsListening() {
  return Boolean(recognitionAPI())
}

export function startListening(onResult, lang = 'en-IN') {
  const Recognition = recognitionAPI()
  if (!Recognition) return null

  const recognition = new Recognition()
  recognition.lang = lang
  recognition.interimResults = true
  recognition.continuous = false
  recognition.onresult = (event) => {
    const results = Array.from(event.results)
    const interim = results.filter(result => !result.isFinal)
    const final = results.slice(event.resultIndex).filter(result => result.isFinal)
    onResult({
      final: final.map(result => result[0].transcript.trim()).filter(Boolean),
      interim: interim.map(result => result[0].transcript).join(' '),
    })
  }
  recognition.start()
  return recognition
}

export function speak(text, lang = 'en-IN') {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false
  const utterance = new window.SpeechSynthesisUtterance(text)
  utterance.lang = lang
  window.speechSynthesis.speak(utterance)
  return true
}
