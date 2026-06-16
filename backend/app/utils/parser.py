import PyPDF2

def extract(file):
    reader = PyPDF2.PdfReader(file.file)
    text = ""

    for p in reader.pages:
        t = p.extract_text()
        if t:
            text += t

    return text