
import { useState, useEffect } from 'react'

// Dummy Products Data - Shows when backend is not available
const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/220x220?text=No+Image';
const DUMMY_PRODUCTS = [
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": { "rate": 3.9, "count": 120 }
  },
  {
    "id": 2,
    "title": "Mens Casual Premium Slim Fit T-Shirts",
    "price": 22.3,
    "description": "Slim-fitting style, contrast raglan long sleeve.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    "rating": { "rate": 4.1, "count": 259 }
  },
  {
    "id": 3,
    "title": "Mens Cotton Jacket",
    "price": 55.99,
    "description": "Great outerwear jackets for Spring/Autumn/Winter.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
    "rating": { "rate": 4.7, "count": 500 }
  },
  {
    "id": 4,
    "title": "Mens Casual Slim Fit",
    "price": 15.99,
    "description": "The color could be slightly different between on the screen and in practice.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    "rating": { "rate": 2.1, "count": 430 }
  },
  {
    "id": 5,
    "title": "White Gold Plated Princess",
    "price": 9.99,
    "description": "Classic Created Wedding Engagement Solitaire Diamond Promise.",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
    "rating": { "rate": 3.0, "count": 400 }
  },
  {
    "id": 6,
    "title": "White Gold Plated Pearl",
    "price": 12.99,
    "description": "Classic Created Wedding Engagement Solitaire Diamond Promise.",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
    "rating": { "rate": 4.6, "count": 70 }
  },
  {
    "id": 7,
    "title": "Round Cut Diamond Engagement Ring",
    "price": 695,
    "description": "Satisfaction Guaranteed. Return or exchange any order within 30 days.",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UY879_.jpg",
    "rating": { "rate": 4.8, "count": 88 }
  },
  {
    "id": 8,
    "title": "Michael Kors Women's Runway Midnight",
    "price": 299.95,
    "description": "From our Legends Collection, the Naga was inspired by the mythical water dragon.",
    "category": "jewelery",
    "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UY879_.jpg",
    "rating": { "rate": 4.2, "count": 92 }
  },
  {
    "id": 9,
    "title": "SAMSUNG 49-INCH CHG90 144Hz Gaming Monitor",
    "price": 999.99,
    "description": "49 INCH SUPER ULTRAWIDE 32:9 CURVED GAMING MONITOR with 144Hz refresh rate.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/90nB4-I5Ulf._AC_UY879_.jpg",
    "rating": { "rate": 4.4, "count": 69 }
  },
  {
    "id": 10,
    "title": "BIYLACLESEN Women's Winter Snow Boots",
    "price": 56.99,
    "description": "Warmth, comfort, and beautiful design make your winter more than cold.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51y05OyJklL._AC_UX679_.jpg",
    "rating": { "rate": 2.6, "count": 235 }
  },
  {
    "id": 11,
    "title": "White Pullover Hoodie",
    "price": 32.99,
    "description": "Perfect for any weather condition, this classic zip-up hoodie.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51MRXRJlUeL._AC_UY879_.jpg",
    "rating": { "rate": 4.5, "count": 340 }
  },
  {
    "id": 12,
    "title": "Opna Women's Short Sleeve Moisture",
    "price": 29.95,
    "description": "100% Polyester, Machine wash cold with similar colors and tumble.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51eg55mMQpL._AC_UX679_.jpg",
    "rating": { "rate": 4.5, "count": 679 }
  },
  {
    "id": 13,
    "title": "DANVOUY Womens T Shirt Casual Cotton",
    "price": 12.99,
    "description": "95%RAYON 5%SPANDEX, Made in Vietnam, Do Not Bleach, Dry Clean Only.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg",
    "rating": { "rate": 3.8, "count": 130 }
  },
  {
    "id": 14,
    "title": "Vivid Linen Women's Linen Shorts",
    "price": 37.95,
    "description": "100% Linen. Timeless style and comfort meet crisp, light fabric.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/61qYAfsUx3L._AC_UY879_.jpg",
    "rating": { "rate": 4.2, "count": 514 }
  },
  {
    "id": 15,
    "title": "Powered Portable Bluetooth Speakers",
    "price": 64.99,
    "description": "Bluetooth range with 33 hours of playtime.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/51Yj6DTESTL._AC_US435_QL65_ML3_.jpg",
    "rating": { "rate": 4.0, "count": 325 }
  },
  {
    "id": 16,
    "title": "Ultimate 6 Piece Boy's 4.3\" Lego",
    "price": 7.95,
    "description": "From The Home Alone to Scary Movie, build your own lego sets.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/51UNEBqVQUL._AC_SX679_.jpg",
    "rating": { "rate": 4.8, "count": 456 }
  },
  {
    "id": 17,
    "title": "2.4G Wireless Keyboard and Mouse Combo",
    "price": 29.99,
    "description": "Built-in 600mAh rechargeable battery provides up to 6 months of typing.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/61YUpOVUYRL._AC_UX679_.jpg",
    "rating": { "rate": 4.2, "count": 78 }
  },
  {
    "id": 18,
    "title": "MOS LUNCH PATCH Kids Camo Jacket",
    "price": 32.99,
    "description": "Comfortable and stylish kids camouflage jacket.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51LyC-O0aPL._AC_UX679_.jpg",
    "rating": { "rate": 3.9, "count": 145 }
  },
  {
    "id": 19,
    "title": "Elecder Kids Headphones Volume",
    "price": 34.99,
    "description": "Perfect for kids 3+ years old with volume limiting technology.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/51aQcEDMQVL._AC_SX679_.jpg",
    "rating": { "rate": 4.4, "count": 203 }
  },
  {
    "id": 20,
    "title": "Samsung 970 EVO Plus 500GB NVMe SSD",
    "price": 89.99,
    "description": "Ultra-high performance NVMe M.2 SSD for PC and PS5.",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/51kM2qKkoxL._AC_SX679_.jpg",
    "rating": { "rate": 4.6, "count": 567 }
  }
];

function Home() {
  const [product, setProduct] = useState(DUMMY_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [cartMessage, setCartMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const BACKEND_API = import.meta.env.VITE_BACKEND_API || 'http://localhost:3000';

  useEffect(() => {
    // Restore from cache first so UI is stable even before fetch
    try {
      const cache = localStorage.getItem('products_cache');
      if (cache) setProduct(JSON.parse(cache));
    } catch (e) {
      console.log('Failed to parse product cache', e.message);
    }

    async function apicall() {
      try {
        const response = await fetch(`${BACKEND_API}/products`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
          console.log('Products fetch not ok, keeping cached/default products');
          return;
        }

        const result = await response.json();
        let productsArray = [];
        if (Array.isArray(result)) productsArray = result;
        else if (result.products && Array.isArray(result.products)) productsArray = result.products;

        // Sanitize images so missing or empty image fields use the placeholder
        const sanitized = productsArray.map(p => {
          const img = p && p.image && p.image.toString().trim() ? p.image.toString().trim() : PLACEHOLDER_IMAGE;
          return { ...p, image: img };
        });

        const missingImages = sanitized.filter(p => p.image === PLACEHOLDER_IMAGE).length;

        // Only replace current products if backend returned a non-empty list
        if (sanitized.length > 0) {
          setProduct(sanitized);
          try { localStorage.setItem('products_cache', JSON.stringify(sanitized)); } catch {}
          if (missingImages > 0) console.log(`${missingImages} products missing images, using placeholders`);
        } else {
          console.log('Fetched products empty — keeping cached/default products');
        }
      } catch (error) {
        console.log('Backend not available, keeping cached/default products:', error.message);
      }
    }

    apicall();
  }, []);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    setCartMessage(`✓ "${product.title.slice(0, 20)}..." added to cart!`);
    setTimeout(() => setCartMessage(''), 2000);
  };

  const categories = ['all', ...new Set(product.map(p => p.category))];
  const filteredProducts = selectedCategory === 'all' 
    ? product 
    : product.filter(p => p.category === selectedCategory);

  const getCategoryColor = (category) => {
    const colors = {
      "men's clothing": 'category-mens',
      "women's clothing": 'category-womens',
      "jewelery": 'category-jewelry',
      "electronics": 'category-electronics'
    };
    return colors[category] || 'category-default';
  };

  return (
    <div className="home-bg">
      <h2 className="home-title">✨ Featured Products</h2>
      
      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? '🏠 All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {cartMessage && <div className="cart-toast">{cartMessage}</div>}
      
      <div className="product-grid">
        {filteredProducts.map((p, idx) => (
          <div className={`product-card ${getCategoryColor(p.category)}`} key={p.id || idx}>
            {/* Badge for top rated products */}
            {p.rating && p.rating.rate >= 4.5 && <span className="product-badge">⭐ TOP RATED</span>}
            {idx < 2 && selectedCategory === 'all' && <span className="product-badge new-badge">🆕 NEW</span>}
            
            <img
              className="product-img"
              src={p.image || PLACEHOLDER_IMAGE}
              alt={p.title || 'Product image'}
              loading="lazy"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = PLACEHOLDER_IMAGE }}
            />
            
            <div className="product-info">
              <h3 className="product-title">{p.title.slice(0, 35)}{p.title.length > 35 ? '...' : ''}</h3>
              
              {p.rating && (
                <div className="product-rating">
                  <span className="rating-stars">⭐ {p.rating.rate}</span>
                  <span className="rating-count">({p.rating.count} reviews)</span>
                </div>
              )}
              
              {p.category && (
                <span className="product-category">{p.category}</span>
              )}
              
              <p className="product-price">${p.price}</p>
            </div>
            
            <button className="product-btn" onClick={() => handleAddToCart(p)}>
              🛒 Add to Cart
            </button>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <span>🛍️ Cart Items: <strong>{cart.length}</strong></span>
      </div>
    </div>
  );
}

export default Home
