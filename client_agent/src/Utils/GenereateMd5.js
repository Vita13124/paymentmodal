var md5 = require("md5")

function GenereateMd5(type,date,partner_id,partner_link){
    return md5(type+date+partner_id+partner_link)
}
export default GenereateMd5