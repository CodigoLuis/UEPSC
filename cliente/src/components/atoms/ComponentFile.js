import '../../styles/input.css';
import Col from 'react-bootstrap/Col';

const ComponentFile = ({ }) => {

    // const loadinfile = (e) => {

    //     const content = e.target.result;
    //     console.log('file content',  content)
    //     // You can set content in state and show it in render.

    //     handleChangeFile(content);
        
    // }

    // const handleChangeFile = (file) => {
    //     let fileData = new FileReader();
    //     fileData.onloadend = function(e) {};
    //     reader.readAsText(file);
    //     // let error = reader.error;
    //     // let texte=reader.result;

    //     // console.log(texte)
    //   }

    return (

        <Col>
            <label
                for="inputFile"
                className={`form-control labelFile`}
            >
                <div className="d-flex flex-column">
                    <div>
                        <img
                            id=""
                            className={"labelFile__imgDownload"}
                            src="/cloudUpload.svg"
                            alt="imagen de descargar"
                        />
                    </div>
                    <h5>Upload file the you device</h5>
                    <span>Select file: .jpg .png .jpeg</span>
                </div>
            </label>

            <input
                type="file"
                className="d-none"
                id="inputFile"
                name="inputFile"
                // onChange={loadinfile}
            />
        </Col>

    );
}

export { ComponentFile };