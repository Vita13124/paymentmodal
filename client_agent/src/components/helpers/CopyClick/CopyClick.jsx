import { useContext } from "react";
import {CopyToClipboard} from "react-copy-to-clipboard";
import { Context } from "../../..";
import Succses from "../../UI/Notification/Succses";

function CopyClick({text,component}) {
    const {store} = useContext(Context);
    return (
        <CopyToClipboard
            text={text}
            onCopy={() => store.add_message("Успешно скопировано", Succses)}>
            {component}
        </CopyToClipboard>
    )
}
export default CopyClick;