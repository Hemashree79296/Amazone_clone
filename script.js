const products = [
    {
        id: 1,
        title: "Sony WH-1000XM5 Premium Headphones",
        price: 349.99,
        category: "Electronics",
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSi_JAR_nmdfjcskWm_XIh-kpPfCXmnppBOj39V9GR1nVuSY5riixubK4ZaQQFxhjfPYDQxgWk3ijHSdVzu610lj0kxjqSjgCGjtbj3xnqF9zs7x9YZ7T3iiPA",
        description: "Industry-leading noise cancellation, exceptional sound quality, and crystal-clear hands-free calling."
    },
    {
        id: 2,
        title: "Apple Watch Series 9",
        price: 399.00,
        category: "Wearables",
        image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSERUSExIVFhUVGBcXFRcVFRUVFxUYFRUXFxcWFRUZHSggGBomHRYVITEhJSkrLi4vGB8zODMtNygtLisBCgoKDg0OFQ8PGysdFR03Ni0wLS43Ky0tNzctKystNTItLS4tKzcrLjUtNzcyLSsrLSw3KysrNysrKys3ListK//AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABwMEBQYIAQL/xABLEAABAwIBBwcGCgcHBQAAAAABAAIDBBEhBQYHEjFBURMiYXGBkaEUMkJSscFTYnJzgpKys9HwIzM1k6LS4TRDdIOjwvEXJCVjw//EABcBAQEBAQAAAAAAAAAAAAAAAAABAgP/xAAbEQEBAQADAQEAAAAAAAAAAAAAEQECEiExA//aAAwDAQACEQMRAD8AmxERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEVjXZYp4TaWZjT6pPO+qMVqeWM/S15bTsYWj03u87qYCCB19yJW9Iowfn1VH0oW9n9CqL88qrfURjqaP5EKlVeqIZs7Km39qt3j2BYmszvqmjGoI/wAxxPdsHbZCp0svFzpVZ6znZLLfiHO/IVxQaTq2EavK6w3cqNcjqJxsg6DRRLm5pgBdq1jBqnZJG03HymXxHSMegqUMl5ShqYxLBI2Rh3tN7Hg4bWnoOKKukXq8QEREBERAREQEREBERAREQEREBERB6tGznz8ZGTFTOaXDAyW1mtPBg2OPTs61j9IudpOvSU77bWyyAjb8G0+09nFRV5JL67QjO6yMsbnOLnVJJcbk6pJJOJJJdtVPyYb53djR+KsvIpPhW+K+hk5x2zDuKIvRTR75ZP4R7l7JTQAfrJb7uc32WVqMk4XM/grjImRjPURwRkl8jraxx1W4lz7dABPYgpVFM9sL5o4nvYxwa+SxLWudsBOwe644ha5NVOccQe8/guqaDJEMNOKZrByQbqlrgCHA+cX8SbknrUC6SM0HZPnvHjTy3MTiLlh3xOO8jcTtHEgo1mNLMp4eJXxrHgO4r6cXcfAL4JdxRX0HO/4CuIpy0bTbfY2PWCN6tMeJQDiSg2rN/PatongsndJH6kji9jhvFieafk2XQWbGXoq6nbURbDg5pxLHja0+HWCCuWgBbVvgf4TuK3jQ7nKaWs8nkNo5yGEHY2TYx3edX6XQg6CREQEREBERAREQEREBERARFic484YaKPXlcATfVbexdbb2IMuo80jZ9cg19NSuvNYh72/3XxWn4T2dezXsraT4Xkhzi4eqC4M6i1pF+0uWFGkCmb5tPF+6d/OpSNRFRKfQf3FfQdOf7p/1Stt/6lRboW9kY9918nSa3dHb6EXvYlOrVtWo+Cf9UrxzKgbY3jrBW0f9TfiH93D/ACLHZY0jF41WwtPSW6hHdgeqw60p1xh43PcbOdbiN6kzQvSh9TUS/BxtY3/Mcce6PxKiGpyjK/nkC3ENwHapG0OZyMgqHRyENbUBrNY7GyNJ1L8A7WcOstVSROqxWdGRGVtLJTvw1hdjvUePNcOo7eIJG9ZZeIrk2tpnxvfG9lnsc5jxwc02I7wrR1+ClDTVkYRVTKhos2obziBgJIwGm/W3U+q5Rm89KCgb8F83PQqjnL5LkANJVYuIs7Y4EA8RbzTfqFuwKiHqrG7WJHrC3btHjZB1DmZlnyyihn9JzbSfLZzX+Iv2hZpRNoGypdlRSk+aWys7eY/2R96llAREQEREBERAREQEREHzNKGNL3GzWgucTuAFye5coZ45ySZRq5J3khhJETNzGDzW24229JK6I0pVnJZJq3etGI/3rmxnwcVy5usoPs7Aeix6x/Sx71863st7VWpm612+ts+UNnfiPpL4DEUj2O6Gj7bF8E+7w/4V1BHzZPkf/SNUTGgpi5NgMTYD3D2L6kIJtuAsOnp77ntVWNlg5/Dmjrdf2C/bZW4QbRmPTiWQ07hg8YX3Ei7T34fSCt8pUPks+o4cwmxHRfEL7zJm1KyNx3c7taQ4exbbpbyeGvLgNjvbgoJjzRq+UpY7uLyxrW6zsXPGqC1zjvNiLneQVmVomiWp16Vtze8bf4HG/wBsLe1pGoaVsleUZNkNudCWzN6A3B/8Dn9y5+qGNBI1RgurKmBsjHRuF2va5rhxDgQfArlrKNE9r3xkXdG5zHdbCWnxCDHu1eAVMkcFUdA7gqZgdwQfNxwVQWtwIxC+ORPBOTdwQbnoryjyOVosbNlvGeqVt2j6+r3Lotcm0NUYpIZh50bwR1scHhdYxvDgHDYQCOo4hB6iIgIiICIiAiIgIiINE03OtkiXpfEP9QH3Lm+y6M05fsh/zkXtK57ihD8G4P8AVOx3ySd/xTt3cFFeRN4K8kaHOLgLXxtwJ226L3VGBiv4o0FGJtg4W85turntdf8Ah8VSMKyHJrx0aDGz+a1trWv2knE9waPoqzcFmabJ0tRK2CBhfI82a0eJJ3AbSTsWRzoyHS0zWQRyGSeMnyuoBPIh5GFPC303Nxue+2xoYrNs2qGdTvFpUxZ60UUj6ion50VK1lor2E08gBaH/FaHR4by88AoiyK208dm2bzrX2u5pxJ/DDxUg6SZ3N8rh9YwVA24sDI2HDfjE7wU1eMvq10Z1sj5ZHsfquaW2AADCDfmloGDcBgPFTlRz8pG19rawBI4HeOw3C5/0UyBjpbmwAbcnZYa2N+FlPORL8gwkW1gX2O0B7i8A9jgpxdP09tyRern/STTcjlCoAwDniTr5RjXE/WLl0Aoa0y0N66N4wD4Bc/Ie8exzVtxRhJMVRdMr+WiHreCt3Ug9ZBa8qV9NlVQ044r55AcUBxuD0OB77g+5dP5k1XK5PpXk3JhjBPS1oafEFcwhurrDi32ELofRHNrZJg+KZW/6riPAhBuKIiAiIgIiICIiAiIg0DTl+yX/Oxe0rnVv5uuitOX7Jf87F7SudWu6e9RWYhmEjbSecBzZNpwGDZB6Q3a20dIwGxZTyAI4GVdNIZqV1mvcQBJBJYa0czRsx2O2YjiC7U6d44rYM284JKKUvYA+N41ZoXYsmYdrXDjibHdfgSCFsqlBQy1MrYIGF8j9gG4b3OPotG8rMZRydBM+R9Brvi5NsgYRzoZHSxtMT7+iA8kO2YHE2Kzz5YqOl8npL68rR5TUEWe8kYxR+qwYjD8SQsaqtgydFJS0zy+dw1ampZzdbjBA/ayMWxcMTuscW6JUkuIvYAYNaBZrRwaNw/JWSqmgcAsfIRxCCtksDlo7Xvc3v8AJOAUh6X4Glok2PYBquG2zrAg8QeHQo/ye+80XOJsTt2DmnZifcpG0u/qT1N9ygpaIs1opWtllc54Ic7k9jOY5oAIviOcTZTOoz0KX8ljvt1Ze7lW2344WPapMVzF5ct37oos03NsaZ3rNmb3OiI9pUpqONM8IcymJwAdLfq1WfgFWUKyPKt3vKzMrI+HiraRsfDxQYsvK81ir57WKnqtQUozfD4rh/CVPehKS+TLerNIPBh96gkMAII339im/QUf/HSf4h33USCRUREBERAREQEREBERBoGnL9kv+di9pXPkVbKLWllHU947rFdB6cv2S/52L2lc6g9faorMQZUntbyia3DlZLe1eFeUlOA3XkJAIuxo89/Ai/ms+Mdu4HG3t0GxaP3kVErQcHQOvgN0kYB6DZzh1OPFZ3KTFg9Hw/7p/wAw/wC8iWyZTZtQaw+okjJ5OR7L7dR7m3tsvY47SrKbKdR8PN+9f+KyksDXEgu1T6JPmk7w53o7rHZxsMRiKqAtcWuBBG0FB5BO580WtI99ifPJNrtOy5P5CkPSywmIgeqD2AAk9VgSo8pz+li518Ttvcc04dX5wUhaWmAxOvuZcdYbcKaMtoX/ALMzhqSW2Y8+O+G7FSWoz0Mf2eL5uX7yJSYrhoo301PtFTDi6Tu1Wj3qSFGWmOcB9MDjqtldbpc6No9hVREMkTlQdE5Zl+UArd9cOAQYl0blT1HLJyVY4KkagILaAG4v0+xTloLbbJz+md/3cShKVwNyPVd7Cp20LRWyW0+tLIfst/2oN7REQEREBERAREQEREGgacv2S/5yL2lc9xvDccHO3DaxvWNjj0bON9g6H03tvkiXoki+2B71zhdRV8yUuJcSSTtJxJ61X1lYRvVzNzXFt72wPXvHYbjsQbbo4N6x/wAw/wC8iW2ZTZtWn6L3XrnfMSfeRLecps2ojTq5qsjMCNSQEtHmkecz5PFvxThwttWWylCQAdxvbsJFj04eIWFlCK85Itki2EXOq5uxwDT4jgcccdy3vS1+rPyP9pWhsaOUjI4m44WYfD89e8aYHEMIAvgB3i3vUGa0M/2eL5ub7yJSYo00Mn9BGOEUh+tKy32SpLVw0UP6WnGWubGMdSFoPRrOc4+BapgUG6SKtzMoVHymD6IiZq9m1VGpvyO7p71bvyWelVnZTKpOymgt35PPSqRoj0q5dlBfHll0FDVAa7q94XQ+iun1MlUwO8Pd9aV5HhZc8VLtg4m57P8AnwXUGa1JyVFTRna2GMHr1BreN0GTREQEREBERAREQEREGo6WaTlckVQHotbJ2RyMefAFcw3wXY1bStljfE8XZI1zHDi14LSO4rkrOHIslFUyU8oxjcQDucNrXdoIPaoLSldY63q4j5Xo+OPYV8a6OGAH0j3YDu+0VTt+fz1IrdtEpvXu/wAPJ9uJSLlNm1R1oeH/AJB3+Hk+3GpOynHtVRqFY27XN3jnN7Bzh3WP0Fr723Nlstc0tOsPRx/PR+KwNbE1rnY2FtZpOy23Hs8QoqnRRh9RE21iSQes2aMN21Z7S9WhxIvtcPA3WAzYrGvquXceZHiCd+r5p6y7HqBWOzmyl5VUWB5oOJ9p7AoJq0SQkUkd90LbdAe4mw+ot9WCzKpmspI3NvqvawsuC06gaAy4OIvi6x9ZZ1axBRVpnhjD4nNH6YtdrH1mNI1Q4dZfj0KVlCOf2UmT1khvcN/Rs4BrLgntdrHqIQRzJWuG2NvcVTNefgm/nsWdkp2HeqD6RqDDGu/9bV8mrO5gCyzqRq+RRt4IGb1Eaiogg28pIxp6nEA9wuV1QoO0PZG18oGW3Np2F1/jvuxo7tc9inFAREQEREBERAREQEREBapn1mTFlBgdg2Zos1x2OHqv7zY7rnitrRBztlDR7yTtV55M7g86t/kuNmu+i4q1OYDzsIPU+L+ddIyRhwLXAEHaCAQesFRJpJzBdEHVdFrNZtlhY5wDPjxgbG8W7towvaQrV8iZq1dJLy0Bs/VLcdV4LXWuCLm+wdyzMzsqO26p/wAh3uUfCpqBsmk7yvsZRqh/fP709Ljbqihyg69wBfDCF/53BaxlzN6sd577tGwOIaNpNg0Y7TfEb1ROVqr4Zyoy19Q7bIT3IXGNc2djdTYN9iMe263bRRms2rqgJReOMcpKPWsQGxnoJOPQHLVACTd1ypX0GygT1LN7o2OHUx7gfvGqpUvgIiEorD525V8mpXvb+sdzIx8dwOPYLu7FA9ZkxzjfWt1G62jSHnDJUzfoQTFHdrbel6zx1kDsAWmmtl3sKCm/Jzx6ZVJ9E8el4f1VY17/AFXdypurj6p7igtzTv8AW8P6r1rHN2lVBV33HuWxZlZCNfVsjLf0TOfMfig+b1uNh3ncglLRZkXyaha9wtJUHlXX2hpFox9XH6RW4IBbYiAiIgIiICIiAiIgIiICIiAiIghrSPmcaVxqYGAwOPObb9S49XoE7OBw4KPTVn4Md5XUsjA4FrgCCCCCLgg4EEbwonzy0dmImalYXx7XRjF8fyRte3xHTtRncRj5aPgvH+ieWN+CPeFcGaP1H9w/FecpFwePoj8URR8rj+Dd4LK5n5e8jq45wDqg2e0bSx2Dh7+sBY/Wh4kfRK8PI7n/AMLvwRXT9NUNkY2Rjg5jwHNcNhBxBC0PSLnYWMdT04Ljslc3EDiwW29PdxUd5FzwqKeB9PFKOTcbi+Jjv52odoB39+GN/BPMcRLGfpuHtajSxflp+8O7QV8HLPFZA1E/Fh+m33qlJUTb42n6TPxQWJyo0qm6taVVnqXb47dlx3heU0LpnCNkRdI82a1rcSUHkMZlLY42l8jyGsaBiSdynvMnNttBTCPAyO50zhvdbYD6rdg7TvWLzAzIbRN5aWzqhwthi2IHa1p3u4u7Bhe+5oCIiAiIgIiICIiAiIgIiICIiAiIgL1eIg1vK2Y1FUPL3RljnG7jGdXWPEtIIv1BaPlzR3PG88hEyaP0edqyAcHA2BPSPBS4iJEEyZoVY20MnYSfY0q0lzbmG2inH0XH/aF0CvUI5xmyMW4+TzA9LbeKt2slbsjez5JJHdgulrrwgHchHNVTXS7C7HeC257bjarzJ2QaqpbrxU0jgMNZlmtPeLHsXQhpY9vJs+q38FVCCHs39GlTIf8AuHchHwBa+R3QLGzes9ykvN/Numom2gjs4+c93Okd1uO7oFh0LLIiiIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIg//Z",
        description: "Smarter, brighter, and more powerful with the new S9 SiP and double tap gesture."
    },
    {
        id: 3,
        title: "Meta Quest 3 VR Headset",
        price: 499.99,
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=600",
        description: "Breakthrough mixed reality that transforms your home into a virtual playground."
    },
    {
        id: 4,
        title: "Dell XPS 13 Plus",
        price: 1299.00,
        category: "Computing",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600",
        description: "The most powerful XPS 13 yet, with a sleek seamless design and 12th Gen Intel Core processors."
    },
    {
        id: 5,
        title: "Hydro Flask 32 oz Wide Mouth",
        price: 44.95,
        category: "Home & Kitchen",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzjNfVMmAaQXWasMSlT4QF5cHF4hXXEmQW0MVc4p3bf72iIc77gwythELs5jbR0dLcBVU&usqp=CAU",
        description: "TempShield insulation keeps drinks cold for up to 24 hours and hot for up to 12."
    },
    {
        id: 6,
        title: "Kindle Paperwhite (16 GB)",
        price: 149.99,
        category: "Books",
        image: "https://media.wired.com/photos/6710fb9522b077a9774ebe4d/master/w_1600%2Cc_limit/Kindle-Paperwhite-2024-12th-Generation-(pink)-Front-Back-Reviewer-Photo-SOURCE-Brenda-Stolyar.jpg",
        description: "Now with a 6.8\" display and thinner borders, adjustable warm light, and up to 10 weeks of battery life."
    }
];

const productGrid = document.getElementById('product-list');
const cartCountElement = document.querySelector('.cart-count');
let cartCount = 0;

// Initialize Products
function renderProducts(items) {
    productGrid.innerHTML = items.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-price-row">
                    <span class="price">$${product.price}</span>
                    <button class="add-btn" onclick="addToCart(event)">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(event) {
    event.stopPropagation();
    cartCount++;
    cartCountElement.textContent = cartCount;

    // Animation
    cartCountElement.parentElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCountElement.parentElement.style.transform = 'scale(1)';
    }, 200);
}

// Search Functionality
const searchInput = document.querySelector('.search-bar input');
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
    renderProducts(filtered);
});

// Initial Render
renderProducts(products);

// Hero Content Entry Animation
document.addEventListener('DOMContentLoaded', () => {
    console.log('Amazon Premium Clone Initialized');
});
