// 从模块版Vue导入API（关键修正）
import { createApp, ref } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';
// 导入所有组件
import { productDisplay } from './components/ProductDisplay.js';
import { reviewForm } from './components/ReviewForm.js';
import { reviewList } from './components/ReviewList.js';
import { productDetails } from './components/ProductDetails.js';

const app = createApp({
    setup() {
        // 购物车数据（存储商品ID）
        const cart = ref([]);
        // 会员状态（影响运费）
        const premium = ref(false);

        // 添加商品到购物车
        function updateCart(productId) {
            cart.value.push(productId);
        }

        // 从购物车移除商品
        function removeFromCart(productId) {
            const index = cart.value.findIndex(id => id === productId);
            if (index !== -1) {
                cart.value.splice(index, 1);
            }
        }

        return {
            cart,
            premium,
            updateCart,
            removeFromCart
        };
    }
});

// 注册全局组件
app.component('product-display', productDisplay);
app.component('review-form', reviewForm);
app.component('review-list', reviewList);
app.component('product-details', productDetails);

// 挂载应用
app.mount('#app');