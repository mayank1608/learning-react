import registerModel from "./registerModel.js";
import shopModel from "./shopModel.js"

//one to one relation parent child
registerModel.hasOne(shopModel, {
    foreignKey: "userId",
    onDelete: "CASCADE"
})
//child to parent
shopModel.belongsTo(registerModel, {
    foreignKey: "userId",
})
export { registerModel, shopModel }
