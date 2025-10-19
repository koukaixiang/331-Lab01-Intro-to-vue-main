// 导入Vue API（保持模块一致性）
import { ref } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const productDetails = {
    template: /*html*/`
        <div class="product-details">
            <h3>Product Details</h3>
            <ul>
                <li v-for="(detail, index) in details" :key="index">
                    {{ detail }}
                </li>
            </ul>
        </div>
    `,
    props: {
        details: {
            type: Array,
            required: true,
            validator: (value) => value.length > 0
        }
    }
};

export { productDetails }; // 导出组件（关键修正：补充导出语句）