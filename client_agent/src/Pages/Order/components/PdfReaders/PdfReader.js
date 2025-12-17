import checks from "./ЧЕКИ.pdf"
function PdfReader() {
    return (
        <embed
            src={checks}
            type="application/pdf"
            style={{
                width: "100vw",
                height: "100vh",
                border: "none"
            }}
        />
    );

}
export default PdfReader