import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export const exportResumeAsPdf = async (element, fileName = "resume.pdf") => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
  })
  const imageData = canvas.toDataURL("image/png")

  const pdf = new jsPDF("p", "pt", "a4")
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height)
  const imgWidth = canvas.width * ratio
  const imgHeight = canvas.height * ratio
  const x = (pageWidth - imgWidth) / 2
  const y = 20

  pdf.addImage(imageData, "PNG", x, y, imgWidth, imgHeight)
  pdf.save(fileName)
}
