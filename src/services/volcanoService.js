import Volcano from "../models/Volcano.js";

export default {
     create(volcanoData, ownerId) {
        return Volcano.create({ ...volcanoData, owner: ownerId });
        // дори да се взимат всички данни от productData, инжектираме ownerId отделно в owner полето за Product
        // еквивалент Product.create(Object.assign({}, productData, owner: ownerId))
    // което е Създаване на обект в който се spread productData и след това над нея се добавя за полето owner стойността ownerId
    },
    async getById(volcanoId) {
        return Volcano.findById(volcanoId);
    },
    async getAll(filter = {} ) { 
        // филтъра работи за search, за да не дава грешка го рпавим {}

        let query = Volcano.find()

        if (filter.search || filter.typeVolcano) {
            query = query.find({name: {$regex: filter.search, $options: 'i'}})
            query = query.find({typeVolcano: {$regex: filter.typeVolcano, $options: 'i'}})
            console.log(query)
        }

        return query
    },

    getLatest() {
        return Volcano.find().sort({_id: -1}).limit(3)
        // id-тата всъщност се подреждат по възxодящ ред и всяко следващо е по-голямо от следващото
        // с -1 ще започнат в обратен ред (от последното създадено) limit() е за колко броя да вземе от резултатите
    },
    
    async vote(volcanoId, userId) {
        console.log('async')

        const volcano = await Volcano.findById(volcanoId);
        console.log(volcano)
        

        if (volcano.owner.equals(userId)) {
            throw new Error('Author cannot recommend their volcano entry!'); // will be catch in the Controller
        }

        volcano.voteList.push(userId);
        // return Volcano.findOneAndUpdate({volcanoId}, {$push: { voteList: userId } });

        console.log(volcano)

        return volcano.save();

        // mongoDB magic
        // return Product.findOneAndUpdate(volcanoId, {$push: { recommendList: userId } });
        // mongoDB push operator, посочва се кое поле и какво да се добави в него и понеже е масив ще се натрупват
    },

    async edit( volcanoId ,volcanoEdit, userId ) {
        const volcano = await Volcano.findById(volcanoId)
        console.log('volcano')
        if (!volcano.owner.equals(userId)) {
            throw new Error('Authors cannot recommend their volcano entry!'); // will be catch in the productController
        }
        return Volcano.findByIdAndUpdate(volcanoId ,volcanoEdit, { runValidators: true });
        // при findByIdAndUp се заобикалят валидаторите и за това се добавя runValidators: true
    },
    
     async delete(volcanoId, userId) {
           const volcano = await Volcano.findById(volcanoId)
        if (volcano.owner.equals(userId)) {
            return Volcano.findByIdAndDelete(volcanoId);
        } else {
            throw new Error('Only authors can delete their volcano enry!'); // will be catch in the productController
        }
    }
}