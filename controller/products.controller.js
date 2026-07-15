const productModel = require("../model/product.model");

//Get Method
const getallProduct = async (req, res) => {
    try {
        const {search, category, minPrice, maxPrice, sort} = req.body;

        let filter = {};

        //search 
        if(search){
            filter.title = {
                $regex: search,
                $options: "i"
            };        
        }

        //filter
        if(category){
            filter.category = category;
        }

        //filter by price
         if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }
    // Sorting
    let sortOption = {};

    if (sort === "price_asc") {
      sortOption.price = 1;
    } else if (sort === "price_desc") {
      sortOption.price = -1;
    } else if (sort === "name_asc") {
      sortOption.title = 1;
    } else if (sort === "name_desc") {
      sortOption.title = -1;
    }

const products = await Product.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });

    } catch (error) {
        res.status(500).json({ message: "Server error.Please try after sometime"});
    }
    
}

module.exports = {getallProduct};
