import styles from "./Table.module.css"
function Table({ head, body, tfoot }) {
    return (
        <div className={styles.tableResponsive}>


            <table className={`${styles.fade} ${styles.table}`}>

                <thead>

                    {head}
                </thead>
                <tbody>
                    {body}

                </tbody>
                <tfoot className={styles.tfoot}>
                    <tr>
                        <td colSpan="10">
                            <div className={styles.tfootContainer}>{tfoot}</div>
                        </td>
                    </tr>
                </tfoot>

            </table>

        </div>
    )
}
export default Table;