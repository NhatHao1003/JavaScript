import './ProductCard.css';

function ProductCard(){
    return (
        <div className="product-card">
            <img src="https://product.hstatic.net/200000278317/product/da-bong-nike-zoom-mercurial-vapor-15-academy-tf-dj5635-700-trang-kem-1_a8e2077caa6c4d3594fb882cf391628e.jpg" alt="Product" className="product-image" />
            <h2 className="product-title">Nike Air Zoom <br /> Vapor 15 Elite</h2>
            <span className="product-price">1,990,000 VND</span>
            <br />
            <button className="btn-add">Add to Cart</button>
        </div>
    )
}

export default ProductCard;