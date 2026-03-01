import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch, Link, useLocation, useHistory, useParams } from 'react-router-dom';
import './App.css';

// Placeholder for icons and images (Kept intact per your request, though no longer actively rendering)
const Placeholder = ({ width, height, text }) => (
  <div className="placeholder" style={{ width, height, backgroundColor: '#e2e2e2' }}>{text}</div>
);

// Functional Back Arrow
const ArrowLeft = () => {
  const history = useHistory();
  return (
    <span onClick={() => history.goBack()} style={{ cursor: 'pointer', paddingRight: '10px' }}>
      &#8592;
    </span>
  );
};

const SearchIcon = () => <span>&#128269;</span>;
const NotificationIcon = () => <span>&#128276;</span>;
const HomeIcon = () => <span>&#127968;</span>;
const FavoriteIcon = () => <span>&#10084;</span>;
const CartIcon = () => <span>&#128722;</span>;
const ProfileIcon = () => <span>&#128100;</span>;
const LocationIcon = () => <span>&#128205;</span>;

// Onboarding Screens
const SplashScreen = () => {
  const history = useHistory();

  useEffect(() => {
    const timer = setTimeout(() => {
      history.push('/onboarding/1');
    }, 2000);
    return () => clearTimeout(timer);
  }, [history]);

  return (
    <div className="screen splash-screen" onClick={() => history.push('/onboarding/1')} style={{ cursor: 'pointer' }}>
      <h1>CoEff</h1>
    </div>
  );
};

const Onboarding1 = () => (
  <div className="screen onboarding-screen">
    <div className="header"><ArrowLeft /></div>
    
    <img 
      src="https://media.istockphoto.com/id/1205419959/vector/vegetables-on-shopping-cart-trolley-grocery-logo-icon-design-vector.jpg?s=612x612&w=0&k=20&c=HgCTmq-4R0-MvKIGrSFJcifqqoJIcducRZBVTO4V5TU=" 
      alt="Shopping Cart Illustration" 
      style={{ width: '100%', height: '250px', objectFit: 'fit', borderRadius: '15px', marginBottom: '20px' }} 
    />
    
    <h2>Welcome to CoEff</h2>
    <p>Smart shopping in the Loop. Compare prices, save instantly.</p>
    <div className="onboarding-footer">
      <Link to="/login"><button className="skip-btn">Skip</button></Link>
      <Link to="/onboarding/4"><button className="next-btn">Next</button></Link>
    </div>
  </div>
);

const Onboarding4 = () => (
  <div className="screen onboarding-screen">
    <div className="header"><ArrowLeft /></div>
    
    <img 
      src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80" 
      alt="Cash Register Illustration" 
      style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '15px', marginBottom: '20px' }} 
    />
    
    <h2>Best price guaranteed</h2>
    <p>Allowing you to stock up on your favorite items while staying within your budget.</p>
    <div className="onboarding-footer">
      <Link to="/login" className="full-width"><button className="next-btn">Get Started</button></Link>
    </div>
  </div>
);

const LoginPage = () => (
  <div className="screen login-screen">
    <div className="header"><ArrowLeft /></div>
    <h2>Get started</h2>
    <p>You can log in or make an account if you're new.</p>
    <div className="input-group">
      <span className="country-code">Let's &#x1F1FA;&#x1F1F8; +1</span>
      <input type="text" placeholder="Phone number" />
    </div>
    <Link to="/login/otp" className="footer-btn-link"><button className="continue-btn">Continue</button></Link>
  </div>
);

const LoginOTP = () => (
  <div className="screen login-screen">
    <div className="header"><ArrowLeft /></div>
    <h2>Enter your OTP number</h2>
    <p>We've sent the OTP number via SMS to +1 123 456 7890</p>
    <div className="otp-inputs">
      <input type="text" maxLength="1" />
      <input type="text" maxLength="1" />
      <input type="text" maxLength="1" />
      <input type="text" maxLength="1" />
    </div>
    <Link to="/select-category" className="footer-btn-link"><button className="continue-btn">Continue</button></Link>
  </div>
);

const SelectCategory = () => {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState([]);

  const initialCategories = ['Fresh Produce', 'Meat & Seafood', 'Dairy & Eggs', 'Pantry Staples', 'Canned & Packet Goods', 'Frozen', 'Breakfast'];
  const moreCategories = ['Bakery', 'Beverages', 'Snacks', 'Personal Care', 'Household', 'Pet Care'];

  const displayCategories = expanded ? [...initialCategories, ...moreCategories] : initialCategories;

  const toggleSelection = (cat) => {
    if (selected.includes(cat)) {
      setSelected(selected.filter(item => item !== cat));
    } else {
      setSelected([...selected, cat]);
    }
  };

  return (
    <div className="screen select-category-screen">
      <div className="header"><ArrowLeft /></div>
      <h2>All your grocery need in one place</h2>
      <p>Select your desired shop category.</p>
      <div className="category-pills">
        {displayCategories.map((cat, index) => (
          <span 
            key={index} 
            className={`category-pill ${selected.includes(cat) ? 'selected-green' : ''}`}
            onClick={() => toggleSelection(cat)}
            style={{ cursor: 'pointer' }}
          >
            {cat}
          </span>
        ))}
        {!expanded && (
          <span 
            className="category-pill" 
            onClick={() => setExpanded(true)}
            style={{ cursor: 'pointer', backgroundColor: '#e2e2e2' }}
          >
            View All More
          </span>
        )}
      </div>
      <Link to="/set-location" className="footer-btn-link"><button className="continue-btn">Continue</button></Link>
    </div>
  );
};

const SetLocation = () => (
  <div className="screen set-location-screen">
    <div className="header"><ArrowLeft /></div>
    
    <img 
      src="https://icons.veryicon.com/png/o/internet--web/internet-industry-business-icon/map-location-1.png" 
      alt="Map Illustration" 
      className="onboarding-image"
    />
    
    <h2 style={{ textAlign: 'center' }}>Set your location</h2>
    <p style={{ textAlign: 'center' }}>This will optimize your location for best shopping experience.</p>
    <Link to="/enable-notifications"><button className="continue-btn" style={{ marginBottom: '15px' }}>Allow Google Maps</button></Link>
    <Link to="/enable-notifications"><button className="skip-btn" style={{ width: '100%' }}>Enter Manually</button></Link>
  </div>
);

const EnableNotifications = () => (
  <div className="screen enable-notifications-screen">
    <div className="header"><ArrowLeft /></div>
    
    <img 
      src="https://static.thenounproject.com/png/1633777-200.png" 
      alt="Notification Illustration" 
      className="onboarding-image"
    />
    
    <h2 style={{ textAlign: 'center' }}>Lastly, please enable notification</h2>
    <p style={{ textAlign: 'center' }}>Enable your notifications for more update and important messages about your grocery needs.</p>
    <Link to="/home"><button className="continue-btn" style={{ marginBottom: '15px' }}>Enable Notification</button></Link>
    <Link to="/home"><button className="skip-btn" style={{ width: '100%' }}>Skip for Now</button></Link>
  </div>
);

// Main App Screens
const BottomNav = () => {
  const location = useLocation();
  return (
    <div className="bottom-nav">
      <Link to="/home" className={location.pathname === '/home' ? 'active' : ''}><HomeIcon /> Home</Link>
      <Link to="/favorite-stores" className={location.pathname === '/favorite-stores' ? 'active' : ''}><FavoriteIcon /> Favorite</Link>
      <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}><CartIcon /> Cart</Link>
      <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}><ProfileIcon /> Profile</Link>
    </div>
  );
};

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);

  // Search Products
  const allProducts = [
    { id: 1, name: 'Sprite Can', price: '$1.50' },
    { id: 2, name: 'Egg Pasta', price: '$15.99' },
    { id: 3, name: 'Fresh Wagyu Beef', price: '$20.99' },
    { id: 4, name: 'Chicken Egg', price: '$6.50' },
    { id: 5, name: 'Diet Coke', price: '$1.50' },
    { id: 6, name: 'Pepsi Can', price: '$1.50' },
    { id: 7, name: 'Pineapple', price: '$2.32' },
    { id: 8, name: 'Bananas', price: '$3.44' },
    { id: 9, name: 'Carrots', price: '$2.32' },
    { id: 10, name: 'Green Peas', price: '$2.32' },
    { id: 11, name: 'Spinach', price: '$4.12' },
  ];

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Categories with simple emoji logos
  const categoriesArray = [
    { name: 'Fresh Produce', link: '/fresh-produce', logo: '🥦' },
    { name: 'Meat & Fish', link: '#', logo: '🥩' },
    { name: 'Dairy & Eggs', link: '/dairy-eggs', logo: '🥚' },
    { name: 'Snacks', link: '/snacks', logo: '🥨' },
    { name: 'Pantry', link: '#', logo: '🥫' },
    { name: 'Frozen', link: '#', logo: '🧊' },
    { name: 'Beverages', link: '#', logo: '🧃' },
    { name: 'Bakery', link: '#', logo: '🍞' }
  ];

  const visibleCategories = showAllCategories ? categoriesArray : categoriesArray.slice(0, 4);

  // Today's choice updated with actual images and no placeholders
  const todaysChoiceArray = [
    { name: 'Sprite Can', price: '$1.50', img: 'https://i5.walmartimages.com/asr/86a5c3e8-346d-49c2-b607-97864945838d.e3a37e5e8e6401b84ae71e0eea1cc687.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF' },
    { name: 'Eggs', price: '$1.97', img: 'https://i5.walmartimages.com/seo/Great-Value-Large-White-Eggs-12-Count_b6760ce4-ef2b-4ee7-9c54-1e573897ad73.0e934a9843adc83711b5c933c7777f52.jpeg' },
    { name: 'Wagyu Beef', price: '$20.99', img: 'https://cdn.shopify.com/s/files/1/0012/4328/3505/files/Picture6_acdca27e-0762-4fc5-9319-5fcf9951a736.jpg?v=1705383078' },
    { name: 'Fresh Bananas', price: '$3.44', img: 'https://i5.walmartimages.com/seo/Marketside-Fresh-Organic-Bananas-Bunch_f17ef225-0999-4035-9ed1-7a06607333b4.7c3b33492f937bcc19fe3339d5230929.jpeg' },
  ];

  const popularStoresArray = [
    { name: 'Jewel-Osco', distance: '4 km • 15 mins', rating: '4.8', img: 'https://s3-media0.fl.yelpcdn.com/bphoto/vDYh3kvliRmVc8c-caRtgQ/l.jpg' },
    { name: 'Fresh Mart', distance: '3 km • 12 mins', rating: '4.9', img: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=100&q=80' },
    { name: 'Whole Foods', distance: '6 km • 20 mins', rating: '4.7', img: 'https://assets.simpleviewinc.com/simpleview/image/upload/crm/parkcity/whole-foods-logo10_5ec1a0b1-5056-b3a8-49b0397baf41fcfb.jpg' },
  ];

  return (
    <div className="screen home-screen">
      <div className="home-header">
        <div>
          <h2>Hello Kyran!</h2>
          <p>Location: 60601 <span className="dropdown-arrow">&#9662;</span></p>
        </div>
        <NotificationIcon />
      </div>
      
      <div className="search-bar">
        <SearchIcon /> 
        <input 
          type="text" 
          placeholder="Search anything" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {searchTerm ? (
        <div className="search-results-section" style={{ paddingBottom: '70px' }}>
          <h3>Search Results</h3>
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <Link to={`/compare/${encodeURIComponent(product.name)}`} key={product.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="product-card">
                    <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80" alt={product.name} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} />
                    <p>{product.name}</p>
                    <p>{product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', marginTop: '20px' }}>No products found matching "{searchTerm}"</p>
          )}
        </div>
      ) : (
        <>
          {/* Grocery Themed Banner */}
          <div className="banner" style={{ 
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url(https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80)', 
            backgroundSize: 'cover', 
            backgroundPosition: 'center' 
          }}>
            <h3 style={{ color: '#2ecc71' }}>Fresh Harvest Sale</h3>
            <p>Up to 30% off organic produce</p>
            <button style={{ backgroundColor: '#2ecc71' }}>Shop Now</button>
          </div>
          
          <div className="section-header">
            <h3>Categories</h3>
            <span 
              onClick={() => setShowAllCategories(!showAllCategories)} 
              style={{ cursor: 'pointer' }}
            >
              {showAllCategories ? 'Show Less' : 'View All'}
            </span>
          </div>
          <div className="categories-grid">
            {visibleCategories.map((cat, index) => (
              <Link to={cat.link} key={index} style={{ textDecoration: 'none', color: 'inherit' }} className="category-item">
                <div style={{ 
                  width: '45px', 
                  height: '45px', 
                  backgroundColor: '#e2e2e2', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center', 
                  fontSize: '24px',
                  marginBottom: '5px' 
                }}>
                  {cat.logo}
                </div>
                {cat.name}
              </Link>
            ))}
          </div>
          
          <h3>Today's Choice</h3>
          {/* Scrollable Container */}
          <div className="todays-choice-scroll">
            {todaysChoiceArray.map((item, index) => (
              <Link 
                to="/product-details" 
                key={index} 
                style={{ flex: '0 0 140px', textDecoration: 'none', color: 'inherit' }}
              >
                <div className="product-card">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px', marginBottom: '8px' }} 
                  />
                  <p style={{ margin: '0 0 4px 0', fontSize: '0.9rem' }}>{item.name}</p>
                  <p style={{ margin: '0', fontWeight: 'bold', color: 'var(--primary-color)' }}>{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
          
          <h3>Popular Store</h3>
          <div style={{ marginBottom: '70px' }}>
            {popularStoresArray.map((store, index) => (
              <Link to="/store" key={index} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                <div className="store-card">
                  <img src={store.img} alt={store.name} style={{ width: 60, height: 60, borderRadius: 10, objectFit: 'cover' }} />
                  <div>
                    <h4>{store.name}</h4>
                    <p>{store.distance}</p>
                  </div>
                  <div className="rating">⭐ {store.rating}</div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
      
      <BottomNav />
    </div>
  );
};

const PriceComparisonPage = () => {
  const { productName } = useParams();

  const stores = [
    { id: 1, name: 'Nippon Mart', distance: '4 km • 15 mins', price: 2.32 },
    { id: 2, name: 'Fresh Mart', distance: '3 km • 12 mins', price: 2.50 },
    { id: 3, name: 'Jaya Mart', distance: '12 km • 36 mins', price: 1.99 }, 
    { id: 4, name: 'Nihonggo Mart', distance: '16 km • 45 mins', price: 2.45 },
    { id: 5, name: 'Jewel-Osco', distance: '8 km • 20 mins', price: 2.10 },
  ];

  const minPrice = Math.min(...stores.map(store => store.price));

  const handleAddToCart = (storeName) => {
    alert(`Added ${productName} from ${storeName} to your cart!`);
  };

  return (
    <div className="screen comparison-screen">
      <div className="header">
        <ArrowLeft /> <h2>{productName || 'Product Details'}</h2>
      </div>
      <div className="comparison-list">
        {stores.map((store) => (
          <div key={store.id} className={`comparison-card ${store.price === minPrice ? 'highlight-deal' : ''}`}>
            {store.price === minPrice && <span className="best-deal-badge">Best Deal</span>}
            <img src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=100&q=80" alt={store.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', marginBottom: 0 }} />
            <div className="comparison-info">
              <h4>{store.name}</h4>
              <p className="distance">{store.distance}</p>
              <p className="price-green">${store.price.toFixed(2)}</p>
            </div>
            <button className="add-cart-small-btn" onClick={() => handleAddToCart(store.name)}>Add</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// UPDATED COMPONENT: FavoriteStores
// ==========================================
const FavoriteStores = () => {
  const storesData = [
    {
      name: 'Jewel-Osco',
      distance: '4 km • 15 mins',
      image: 'https://s3-media0.fl.yelpcdn.com/bphoto/vDYh3kvliRmVc8c-caRtgQ/l.jpg',
    },
    {
      name: 'Fresh Mart',
      distance: '3 km • 12 mins',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80',
    },
    {
      name: 'Whole Foods',
      distance: '12 km • 36 mins',
      image: 'https://assets.simpleviewinc.com/simpleview/image/upload/crm/parkcity/whole-foods-logo10_5ec1a0b1-5056-b3a8-49b0397baf41fcfb.jpg',
    },
    {
      name: 'Nihonmart',
      distance: '16 km • 45 mins',
      image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=100&q=80',
    }
  ];

  return (
    <div className="screen favorite-screen">
      <div className="header"><ArrowLeft /> <h2>Favorite Store</h2></div>
      <div className="store-list">
        {storesData.map((store, index) => (
          <div key={index} className="store-card">
            <img src={store.image} alt={store.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '10px' }} />
            <div>
              <h4>{store.name}</h4>
              <p>{store.distance}</p>
            </div>
            <FavoriteIcon />
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
};
// ==========================================

const ProfilePage = () => (
  <div className="screen profile-screen">
    <div className="header"><ArrowLeft /> <h2>Profile Details</h2></div>
    <div className="profile-info">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTNheW9ZkmmEOOngUK44UgnAN7EUUNT7W7Dw&s" alt="User" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '50%' }} />
      <div>
        <h4>Larry</h4>
        <p>larry.cat@email.com</p>
      </div>
      <span>&#9998;</span>
    </div>
    <h3>General</h3>
    <ul className="profile-menu">
      <li><LocationIcon /> Address Detail <span>&#8250;</span></li>
      <Link to="/previous-orders" style={{ textDecoration: 'none' }}>
        <li><CartIcon /> My Orders <span>&#8250;</span></li>
      </Link>
      <li><span>&#128065;</span> Appearance <span>&#8250;</span></li>
      <li><span>&#128274;</span> Change Password <span>&#8250;</span></li>
    </ul>
    <h3>Support</h3>
    <ul className="profile-menu">
      <li><span>&#10067;</span> Need Help? Let's Chat <span>&#8250;</span></li>
      <li><span>&#128274;</span> Privacy Policy <span>&#8250;</span></li>
    </ul>
    <BottomNav />
  </div>
);

const StorePage = () => (
  <div className="screen store-screen">
    <img src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80" alt="Store Banner" style={{ width: '100%', height: '150px', objectFit: 'cover', marginBottom: '20px' }} />
    <div className="header" style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 1, color: 'white' }}>
      <ArrowLeft />
    </div>
    <div className="store-details">
      <div className="store-header">
        <div>
          <h2>Nippon Mart</h2>
          <p>4 km • 15 mins</p>
          <p>⭐ 4.8 (435 Ratings)</p>
        </div>
        <FavoriteIcon />
      </div>
      <div className="search-bar">
        <SearchIcon /> <input type="text" placeholder="Search product" />
      </div>
      <div className="category-pills">
        {['All Product', 'Dairy Product', 'Snacks', 'Vegetables'].map((cat, index) => (
          <span key={index} className={`category-pill ${index === 0 ? 'active' : ''}`}>{cat}</span>
        ))}
      </div>
      <div className="products-grid">
        <div className="product-card"><img src="https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=200&q=80" alt="Egg Pasta" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} /><p>Egg Pasta</p><p>$15.99</p></div>
        <Link to="/product-details" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="product-card"><img src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=200&q=80" alt="Fresh Wagyu Beef" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} /><p>Fresh Wagyu Beef</p><p>$20.99</p></div>
        </Link>
        <div className="product-card"><img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=200&q=80" alt="Sprite Can" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} /><p>Sprite Can</p><p>$1.50</p></div>
        <div className="product-card"><img src="https://images.unsplash.com/photo-1587486913049-53fc88980aec?auto=format&fit=crop&w=200&q=80" alt="Chicken Egg" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} /><p>Chicken Egg</p><p>$6.50</p></div>
        <div className="product-card"><img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=200&q=80" alt="Diet Coke" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} /><p>Diet Coke</p><p>$1.50</p></div>
        <div className="product-card"><img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=200&q=80" alt="Pepsi Can" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }} /><p>Pepsi Can</p><p>$1.50</p></div>
      </div>
    </div>
  </div>
);

const ProductDetails = () => (
  <div className="screen product-details-screen">
    <div className="header"><ArrowLeft /></div>
    <img src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80" alt="Product Image" style={{ width: '100%', height: '250px', objectFit: 'cover', marginBottom: '20px' }} />
    <div className="product-info">
      <h2>Fresh Wagyu Beef</h2>
      <p className="price">$20.99</p>
      <h3>Description</h3>
      <p>Wagyu beef, originating from Japan, is celebrated for its exceptional marbling, tenderness, and rich flavor. This premium beef, from specific Japanese cattle breeds, textures fine streaks of intramuscular fat, creating a melt-in-your-mouth... <span className="read-more">Read More</span></p>
      <h3>Choose Variant</h3>
      <div className="variants">
        {['1 kg', '500 Gr', '250 Gr', '100 Gr'].map((variant, index) => (
          <span key={index} className={`variant-pill ${index === 1 ? 'active' : ''}`}>{variant}</span>
        ))}
      </div>
    </div>
    <div className="product-footer">
      <button className="add-to-cart-btn">Add to Cart</button>
      <button className="buy-now-btn">Buy Now</button>
    </div>
  </div>
);

const CategoryPage = ({ title }) => {
    const products = [
        { name: 'Pineapple', weight: '1 each', price: '$2.32 - $5.44' },
        { name: 'Bananas', weight: '1 bunch', price: '$2.32 - $5.44' },
        { name: 'Carrots', weight: '1 bag', price: '$2.32 - $5.44' },
        { name: 'Green Peas', weight: '1 bag', price: '$2.32 - $5.44' },
        { name: 'Spinach', weight: '1 bunch', price: '$2.32 - $5.44' },
    ];
    return (
        <div className="screen category-page-screen">
            <div className="header"><ArrowLeft /> <h2>Categories</h2></div>
            <div className="search-bar">
                <SearchIcon /> <input type="text" placeholder={`Search in ${title}`} />
            </div>
            <h3>Products</h3>
            <div className="product-list">
                {products.map((prod, index) => (
                    <div key={index} className="product-list-item">
                        <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=100&q=80" alt={prod.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '10px' }} />
                        <div className="prod-details">
                            <h4>{prod.name}</h4>
                            <p>{prod.weight}</p>
                            <p>{prod.price}</p>
                        </div>
                        <button className="view-btn">View</button>
                    </div>
                ))}
            </div>
            <div className="category-footer">
                <button className="checkout-btn">Checkout</button>
            </div>
            <BottomNav />
        </div>
    );
}

const FreshProduce = () => <CategoryPage title="Fresh Produce" />;
const DairyEggs = () => <CategoryPage title="Dairy & Eggs" />;
const Snacks = () => <CategoryPage title="Snacks" />;

const PreviousOrders = () => (
  <div className="screen previous-orders-screen">
    <div className="header"><ArrowLeft /> <h2>Order Details</h2></div>
    <div className="store-card">
      <img src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=100&q=80" alt="Nippon Mart" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '10px' }} />
      <div>
        <h4>Nippon Mart</h4>
        <p>#123456789</p>
      </div>
      <span className="status-delivered">Delivered</span>
    </div>
    <div className="order-info">
      <p><strong>Date & Time</strong><br/>25/09/2023, 6:30 PM</p>
      <p><strong>Delivered to</strong><br/>Home: Kemayoran, Cendana Street | admin@mail.com</p>
    </div>
    <div className="order-items">
      <div className="order-item"><img src="https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=100&q=80" alt="Egg Pasta" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '8px' }} /> <p>Egg Pasta<br/>$15.99</p> <span>x1</span></div>
      <div className="order-item"><img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=100&q=80" alt="Diet Coke" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '8px' }} /> <p>Diet Coke<br/>$1.50</p> <span>x2</span></div>
    </div>
    <div className="order-summary">
      <p>Subtotal <span>$17.49</span></p>
      <p>Delivery Fee <span>$5.00</span></p>
      <p>Tax & Other Fees <span>$2.50</span></p>
      <p className="total">Total <span>$25.99</span></p>
    </div>
  </div>
);

// Shopping List / Cart
const ShoppingList = () => {
  const [cartData, setCartData] = useState([
    {
      storeId: 1,
      storeName: 'Nippon Mart',
      items: [
        { id: 101, name: 'Fresh Wagyu Beef', variant: '500 gr', price: 20.99, isChecked: true, img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=100&q=80' },
        { id: 102, name: 'Chicken', variant: '3.6 lb', price: 6.50, isChecked: true, img: 'https://i5.walmartimages.com/seo/Freshness-Guaranteed-Thin-Sliced-Boneless-Skinless-Chicken-Breasts-1-7-3-0-lb-Tray_ab5f3d5d-e243-4ce3-ae3b-eb1895dcb964.b36502e5b5f81d30eab4175c4ce931e3.jpeg' },
      ]
    },
    {
      storeId: 2,
      storeName: 'Fresh Mart',
      items: [
        { id: 201, name: 'Pasta', variant: '400 gr', price: 14.99, isChecked: true, img: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=100&q=80' },
        { id: 202, name: 'Sprite Can', variant: '330 ml', price: 1.25, isChecked: false, img: 'https://i5.walmartimages.com/asr/86a5c3e8-346d-49c2-b607-97864945838d.e3a37e5e8e6401b84ae71e0eea1cc687.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF' },
        { id: 203, name: 'Carrots', variant: '1 bag', price: 2.30, isChecked: true, img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=100&q=80' },
      ]
    }
  ]);

  const handleItemToggle = (storeId, itemId) => {
    const newCartData = cartData.map(store => {
      if (store.storeId === storeId) {
        const newItems = store.items.map(item => 
          item.id === itemId ? { ...item, isChecked: !item.isChecked } : item
        );
        return { ...store, items: newItems };
      }
      return store;
    });
    setCartData(newCartData);
  };

  const handleStoreToggle = (storeId) => {
    const storeToUpdate = cartData.find(s => s.storeId === storeId);
    const allChecked = storeToUpdate.items.every(item => item.isChecked);

    const newCartData = cartData.map(store => {
      if (store.storeId === storeId) {
        const newItems = store.items.map(item => ({ ...item, isChecked: !allChecked }));
        return { ...store, items: newItems };
      }
      return store;
    });
    setCartData(newCartData);
  };

  const storeTotals = cartData.map(store => {
    const total = store.items
      .filter(item => item.isChecked)
      .reduce((sum, item) => sum + item.price, 0);
    return { name: store.storeName, total };
  }).filter(store => store.total > 0); 

  const bestStore = storeTotals.length > 0 
    ? storeTotals.reduce((min, store) => store.total < min.total ? store : min, storeTotals[0])
    : null;

  return (
    <div className="screen shopping-list-screen">
      <div className="header"><ArrowLeft /> <h2>Shopping List</h2></div>
      
      {bestStore && (
        <div className="best-store-suggestion top-suggestion">
          <h4>💡 Best Overall Deal</h4>
          <p>
            Based on your selected items, checking out at <strong>{bestStore.name}</strong> offers the best subtotal: <strong style={{color: '#2ecc71'}}>${bestStore.total.toFixed(2)}</strong>!
          </p>
        </div>
      )}

      {cartData.map(store => {
        const storeCheckedCount = store.items.filter(i => i.isChecked).length;
        const isStoreFullyChecked = storeCheckedCount === store.items.length && store.items.length > 0;

        return (
          <div key={store.storeId} className="cart-store-group">
            <div className="cart-store">
              <input 
                type="checkbox" 
                checked={isStoreFullyChecked} 
                onChange={() => handleStoreToggle(store.storeId)}
                style={{ cursor: 'pointer' }}
              />
              <div>
                <h4>{store.storeName}</h4>
                <p>{storeCheckedCount} items selected</p>
              </div>
            </div>

            <div className="cart-items">
              {store.items.map(item => (
                <div key={item.id} className="cart-item">
                  <input 
                    type="checkbox" 
                    checked={item.isChecked} 
                    onChange={() => handleItemToggle(store.storeId, item.id)}
                    style={{ cursor: 'pointer' }}
                  />
                  {/* UPDATED: Dynamic image source here */}
                  <img src={item.img} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '10px', margin: '0 15px 0 0' }} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>Variant: {item.variant}</p>
                    <p className="price-bold">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div className="category-footer">
          <button className="checkout-btn">Checkout</button>
      </div>
      <BottomNav />
    </div>
  );
};
const App = () => (
  <Router>
    <div className="app-container">
      <Switch>
        <Route exact path="/" component={SplashScreen} />
        <Route path="/onboarding/1" component={Onboarding1} />
        <Route path="/onboarding/4" component={Onboarding4} />
        <Route exact path="/login" component={LoginPage} />
        <Route path="/login/otp" component={LoginOTP} />
        <Route path="/select-category" component={SelectCategory} />
        <Route path="/set-location" component={SetLocation} />
        <Route path="/enable-notifications" component={EnableNotifications} />
        <Route path="/home" component={HomePage} />
        <Route path="/favorite-stores" component={FavoriteStores} />
        <Route path="/profile" component={ProfilePage} />
        <Route path="/store" component={StorePage} />
        <Route path="/compare/:productName" component={PriceComparisonPage} /> 
        <Route path="/product-details" component={ProductDetails} />
        <Route path="/fresh-produce" component={FreshProduce} />
        <Route path="/dairy-eggs" component={DairyEggs} />
        <Route path="/snacks" component={Snacks} />
        <Route path="/previous-orders" component={PreviousOrders} />
        <Route path="/cart" component={ShoppingList} />
      </Switch>
    </div>
  </Router>
);

export default App;

/* App.css */
const styles = `
:root {
  --primary-color: #1a1a2e;
  --secondary-color: #f4f4f8;
  --accent-color: #4a90e2;
  --text-color: #333;
  --light-text-color: #777;
  --white: #fff;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e0e0e0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.app-container {
  width: 375px;
  height: 812px;
  background-color: var(--white);
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.screen {
  padding: 20px;
  box-sizing: border-box;
  min-height: 100%;
  position: relative;
}

.header {
  display: flex;
  align-items: center;
  font-size: 1.2rem;
  margin-bottom: 20px;
}
.header h2 { margin-left: 15px; font-size: 1.2rem; margin-bottom: 0; text-transform: capitalize; }

h2 { font-size: 1.5rem; margin-bottom: 10px; color: var(--text-color); }
h3 { font-size: 1.1rem; margin: 15px 0 10px; color: var(--text-color); }
p { color: var(--light-text-color); font-size: 0.9rem; line-height: 1.4; }

button {
  background-color: var(--primary-color);
  color: var(--white);
  border: none;
  padding: 15px;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
}

.placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #a1a1a1;
  margin-bottom: 20px;
  border-radius: 10px;
  background-image: linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc), 
                    linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc);
  background-size: 10px 10px;
  background-position: 0 0, 5px 5px;
}

/* Splash & Onboarding */
.splash-screen {
  background-color: var(--primary-color);
  color: var(--white);
  display: flex;
  justify-content: center;
  align-items: center;
}

.onboarding-screen h2 {
  text-align: center;
  margin-top: 20px;
}

.onboarding-screen p {
  text-align: center;
  padding: 0 10px;
}

.onboarding-image {
  width: 100%;
  max-width: 250px;
  height: 200px;
  object-fit: contain;
  display: block;
  margin: 40px auto;
}

.onboarding-footer {
  display: flex;
  justify-content: space-between;
  align-items: center; /* Ensures buttons are aligned vertically on the same plane */
  position: absolute; /* Pins the footer to the bottom of the screen */
  bottom: 40px;
  left: 20px;
  right: 20px;
}
.onboarding-footer a {
  text-decoration: none;
}
.skip-btn { 
  background-color: transparent; 
  color: var(--light-text-color); 
  width: auto; 
  padding: 15px 0; /* Ensures the padding matches the Next button without background fill */
}
.next-btn { width: auto; padding: 15px 30px; }
.full-width { width: 100%; display: block; }
.full-width button { width: 100%; }

/* Login & Register */
.input-group {
  display: flex;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 10px;
  padding: 5px 10px;
  margin-bottom: 20px;
}
.country-code { margin-right: 10px; }
input[type="text"] { border: none; outline: none; flex-grow: 1; font-size: 1rem; }
.otp-inputs { display: flex; justify-content: space-between; margin-bottom: 20px; }
.otp-inputs input { width: 50px; height: 50px; text-align: center; font-size: 1.5rem; border: 1px solid #ccc; border-radius: 10px; }

/* Category & Location */
.category-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 30px; }
.category-pill { background-color: var(--secondary-color); padding: 8px 15px; border-radius: 20px; font-size: 0.9rem; }
.category-pill.selected-green { background-color: #2ecc71 !important; color: #fff !important; }
.footer-btn-link { position: absolute; bottom: 40px; left: 20px; right: 20px; text-decoration: none; }

/* Home Page */
.home-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
.dropdown-arrow { font-size: 0.8rem; }
.search-bar { display: flex; align-items: center; background-color: var(--secondary-color); padding: 10px 15px; border-radius: 10px; margin-bottom: 20px; }
.search-bar input { background: transparent; border: none; outline: none; flex-grow: 1; margin-left: 10px; font-size: 1rem; }
.banner { padding: 20px; border-radius: 15px; margin-bottom: 20px; position: relative; }
.banner h3 { margin: 0; }
.banner button { width: auto; padding: 8px 20px; font-size: 0.8rem; margin-top: 10px; }
.section-header { display: flex; justify-content: space-between; align-items: center; }
.section-header span { color: var(--accent-color); font-size: 0.9rem; }

/* Categories and Scrollable Grid */
.categories-grid { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
.category-item { width: 22%; display: flex; flex-direction: column; align-items: center; font-size: 0.75rem; text-align: center; }

.todays-choice-scroll { display: flex; overflow-x: auto; gap: 15px; padding-bottom: 10px; scrollbar-width: none; }
.todays-choice-scroll::-webkit-scrollbar { display: none; }
.todays-choice-scroll .product-card { flex: 0 0 140px; }

.products-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px; }
.product-card { background-color: var(--secondary-color); padding: 10px; border-radius: 10px; }
.product-card p { margin: 5px 0; }
.store-card { display: flex; align-items: center; background-color: var(--secondary-color); padding: 10px; border-radius: 10px; margin-bottom: 10px; }
.store-card div { margin-left: 10px; flex-grow: 1; }
.store-card h4 { margin: 0 0 5px; }
.rating { color: orange; font-size: 0.9rem; }

/* Bottom Nav */
.bottom-nav {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 375px;
  background-color: var(--white); display: flex; justify-content: space-around; padding: 10px 0;
  border-top: 1px solid #eee; box-sizing: border-box; z-index: 10;
}
.bottom-nav a { text-decoration: none; color: var(--light-text-color); display: flex; flex-direction: column; align-items: center; font-size: 0.8rem; }
.bottom-nav a.active { color: var(--primary-color); }
.bottom-nav span { font-size: 1.2rem; margin-bottom: 3px; }

/* Price Comparison Page */
.comparison-list { margin-bottom: 60px; }
.comparison-card { display: flex; align-items: center; background-color: var(--secondary-color); padding: 15px; border-radius: 10px; margin-bottom: 15px; position: relative; border: 1px solid transparent; }
.comparison-card.highlight-deal { border-color: #ff9800; background-color: #fff8eb; }
.best-deal-badge { position: absolute; top: -10px; left: 15px; background-color: #ff9800; color: white; font-size: 0.7rem; padding: 3px 8px; border-radius: 10px; font-weight: bold; }
.comparison-card .placeholder { margin-bottom: 0; border-radius: 8px; }
.comparison-info { margin-left: 15px; flex-grow: 1; }
.comparison-info h4 { margin: 0 0 5px 0; font-size: 1rem; }
.comparison-info .distance { margin: 0 0 5px 0; font-size: 0.85rem; color: var(--light-text-color); }
.comparison-info .price-green { color: #2ecc71; font-weight: 500; margin: 0; }
.add-cart-small-btn { width: auto; padding: 8px 15px; font-size: 0.8rem; border-radius: 20px; background-color: var(--primary-color); color: var(--white); border: none; cursor: pointer; }

/* Profile Page */
.profile-info { display: flex; align-items: center; background-color: var(--secondary-color); padding: 15px; border-radius: 10px; margin-bottom: 20px; }
.profile-info div { margin-left: 15px; flex-grow: 1; }
.profile-info h4 { margin: 0 0 5px; }
.profile-menu { list-style: none; padding: 0; margin: 0 0 20px; }
.profile-menu li { display: flex; align-items: center; padding: 15px 0; border-bottom: 1px solid #eee; color: var(--text-color); }
.profile-menu li span:first-child { margin-right: 15px; font-size: 1.2rem; color: var(--light-text-color); }
.profile-menu li span:last-child { margin-left: auto; color: var(--light-text-color); }

/* Store Page */
.store-screen { padding: 0; }
.store-details { padding: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; background-color: var(--white); position: relative; top: -20px; }
.store-header { display: flex; justify-content: space-between; }

/* Product Details */
.product-details-screen { padding: 0; }
.product-details-screen .header { position: absolute; top: 20px; left: 20px; z-index: 1; }
.product-details-screen .header span { background: rgba(255, 255, 255, 0.7); padding: 5px 10px; border-radius: 50%; }
.product-info { padding: 20px; }
.product-info h2 { margin-bottom: 5px; }
.price { font-size: 1.2rem; color: var(--primary-color); font-weight: bold; }
.read-more { color: var(--accent-color); }
.variants { display: flex; gap: 10px; }
.variant-pill { padding: 8px 15px; border: 1px solid #ccc; border-radius: 20px; }
.variant-pill.active { background-color: var(--primary-color); color: var(--white); border: none; }
.product-footer { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 375px; display: flex; padding: 20px; background-color: var(--white); box-sizing: border-box; gap: 15px; }
.add-to-cart-btn { background-color: var(--secondary-color); color: var(--text-color); }

/* Category Pages */
.category-page-screen .product-list { margin-bottom: 70px; }
.product-list-item { display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid #eee; }
.prod-details { margin-left: 15px; flex-grow: 1; }
.prod-details h4 { margin: 0 0 5px; }
.view-btn { width: auto; padding: 8px 20px; font-size: 0.9rem; }
.category-footer { position: fixed; bottom: 60px; left: 50%; transform: translateX(-50%); width: 375px; padding: 20px; background-color: var(--white); box-sizing: border-box; }

/* Orders & Cart */
.shopping-list-screen { padding-bottom: 180px; } 
.status-delivered { background-color: #e6f4ea; color: #1e8e3e; padding: 5px 10px; border-radius: 15px; font-size: 0.8rem; height: fit-content; }
.order-info { margin: 20px 0; p { margin-bottom: 10px; } }
.order-item { display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid #eee; }
.order-item p { margin-left: 15px; flex-grow: 1; }
.order-summary { margin-top: 20px; p { display: flex; justify-content: space-between; margin-bottom: 10px; } .total { font-weight: bold; font-size: 1.1rem; color: var(--text-color); } }

.cart-store-group { margin-bottom: 25px; }
.cart-store { display: flex; align-items: center; padding: 15px; background-color: var(--secondary-color); border-radius: 10px; margin-bottom: 10px; }
.cart-store input { margin-right: 15px; width: 18px; height: 18px; }
.cart-store h4 { margin: 0 0 2px 0; }

.cart-item { display: flex; align-items: center; padding: 15px 0; border-bottom: 1px solid #eee; }
.cart-item input { margin-right: 15px; width: 18px; height: 18px; }
.cart-item .placeholder { margin: 0 15px 0 0; }
.cart-item-info { flex-grow: 1; }
.cart-item-info h4 { margin: 0 0 5px 0; }
.cart-item-info p { margin: 0 0 2px 0; font-size: 0.8rem; }
.price-bold { font-weight: bold; color: var(--primary-color); font-size: 0.95rem !important; }

/* Suggestion Banner */
.best-store-suggestion { background-color: #fff8eb; border: 1px solid #ff9800; border-radius: 10px; padding: 15px; margin-bottom: 20px; }
.best-store-suggestion h4 { margin: 0 0 8px 0; color: #d87c00; }
.best-store-suggestion p { margin: 0; color: var(--text-color); font-size: 0.9rem; }

`;

// Inject styles safely
if (!document.getElementById('injected-styles')) {
  const styleSheet = document.createElement("style");
  styleSheet.id = 'injected-styles';
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}