// 导入Vue API（模块环境必须显式导入）
import { ref, computed } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const productDisplay = {
    template: /*html*/`
        <div class="product-display">
            <div class="product-container">
                <div class="product-image">
                    <!-- 图片路径确保正确，若不存在可替换为占位图 -->
                    <img :src="image" :class="{ 'out-of-stock-image': !inStock }" alt="Product image">
                </div>
            </div>
            <div class="product-info">
                <h1>{{ title }}</h1>
                <p v-if="onSale" style="color:red; font-weight:bold;">{{ saleInfo }}</p>
                <p v-else style="color:green">Not On Sale</p>
                
                <p v-if="inventory > 10">In Stock</p>
                <p v-else-if="inventory <= 10 && inventory > 0">Almost out of Stock</p>
                <p v-else>Out of Stock</p>
                
                <p>Shipping: {{ shipping }}</p>

                <!-- 引入产品详情组件 -->
                <product-details :details="details"></product-details>

                <h3>Available Colors:</h3>
                <div v-for="(variant, index) in variants" :key="variant.id"
                     @mouseover="updateVariant(index)"
                     class="color-circle" :style="{ backgroundColor: variant.color }">
                </div>

                <h3>Size: {{ size.join('/') }}</h3>

                <button class="button" :disabled="!inStock" 
                        @click="addToCart" :class="{ disabledButton: !inStock }">
                    Add To Cart
                </button>
                <button class="button" :disabled="!inStock || !isInCart" 
                        @click="removeFromCart" :class="{ disabledButton: !inStock || !isInCart }">
                    Remove From Cart
                </button>

                <!-- 评论区组件 -->
                <review-list v-if="reviews.length" :reviews="reviews"></review-list>
                <review-form @review-submitted="addReview"></review-form>
            </div>
        </div>
    `,
    props: {
        premium: Boolean,
        cart: Array
    },
    setup(props, { emit }) {

        const product = ref('Boots');
        const brand = ref('SE 331');
        const inventory = ref(100);
        const onSale = ref(true);
        const size = ref(['S', 'M', 'L']);
        const details = ref([
            '50% cotton',
            '30% wool',
            '20% polyester'
        ]);

        const variants = ref([
            { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
            { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 10 }
        ]);
        const selectedVariant = ref(0);
        const reviews = ref([]);


        const title = computed(() => `${brand.value} ${product.value}`);
        const image = computed(() => variants.value[selectedVariant.value].image);
        const inStock = computed(() => variants.value[selectedVariant.value].quantity > 0);
        const saleInfo = computed(() => `${brand.value} ${product.value} is on sale`);
        const shipping = computed(() => props.premium ? 'Free' : 30);

        const isInCart = computed(() => {
            return props.cart.includes(variants.value[selectedVariant.value].id);
        });

        
        function updateVariant(index) {
            selectedVariant.value = index;
        }

        function addToCart() {
            emit('add-to-cart', variants.value[selectedVariant.value].id);
        }

        function removeFromCart() {
            emit('remove-from-cart', variants.value[selectedVariant.value].id);
        }

        function addReview(review) {
            reviews.value.push(review);
        }

        return {
            title, image, inStock, inventory, onSale, saleInfo,
            shipping, details, variants, size, reviews,
            updateVariant, addToCart, removeFromCart, addReview,
            isInCart
        };
    }
};

export { productDisplay }; // 导出组件