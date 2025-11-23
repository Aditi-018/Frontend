// productFetcher.js
// Fetch product data from https://fakestoreapi.com/products
// - Logs Title, Price (with $), and Image URL for each product.
// - Handles errors and prints a friendly message on failure.
// - Bonus: if run in a browser, creates simple product cards and appends them to document.body.

// NOTE: Node.js v18+ includes global fetch. In older Node versions, run in a browser or polyfill fetch.

async function fetchProductsAndRender() {
    const apiURL = "https://fakestoreapi.com/products";

    try {
        console.log("Loading products...");
        const response = await fetch(apiURL);

        if (!response.ok) {
            // Non-2xx response — throw to be handled by catch block
            throw new Error(`HTTP error ${response.status}`);
        }

        const products = await response.json();

        // Log products in the requested format
        products.forEach(product => {
            console.log(`Product: ${product.title}`);
            console.log(`Price: $${product.price}`);
            console.log(`Image: ${product.image}`);
            console.log("---");
        });

        // Bonus: DOM product cards (will run only if `document` exists, i.e., in browser)
        if (typeof document !== "undefined") {
            // Create a container for cards
            const container = document.createElement("div");
            container.style.display = "grid";
            container.style.gridTemplateColumns = "repeat(auto-fit, minmax(220px, 1fr))";
            container.style.gap = "12px";
            container.style.padding = "12px";

            products.forEach(product => {
                const card = document.createElement("div");
                card.style.border = "1px solid #ccc";
                card.style.borderRadius = "8px";
                card.style.padding = "10px";
                card.style.boxShadow = "0 2px 6px rgba(0,0,0,0.06)";
                card.style.display = "flex";
                card.style.flexDirection = "column";
                card.style.alignItems = "center";
                card.style.textAlign = "center";

                const img = document.createElement("img");
                img.src = product.image;
                img.alt = product.title;
                img.style.maxWidth = "120px";
                img.style.height = "120px";
                img.style.objectFit = "contain";
                img.style.marginBottom = "8px";

                const title = document.createElement("div");
                title.textContent = product.title;
                title.style.fontSize = "14px";
                title.style.fontWeight = "600";
                title.style.marginBottom = "6px";

                const price = document.createElement("div");
                price.textContent = `$${product.price}`;
                price.style.fontSize = "13px";
                price.style.color = "#0b7043";
                price.style.marginBottom = "8px";

                const link = document.createElement("a");
                link.href = product.image;
                link.textContent = "Image URL";
                link.target = "_blank";
                link.style.fontSize = "12px";

                card.appendChild(img);
                card.appendChild(title);
                card.appendChild(price);
                card.appendChild(link);

                container.appendChild(card);
            });

            // Append container to body
            document.body.appendChild(container);
        }

    } catch (error) {
        console.error("Failed to load products. Please try again.", error);
        // Also print the user-facing message (as requested)
        console.log("Failed to load products. Please try again.");
    }
}

// Execute when loaded
fetchProductsAndRender();
