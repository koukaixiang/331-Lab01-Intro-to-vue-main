// 导入Vue API（保持模块一致性）
import { ref } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const reviewList = {
    template: /*html*/`
        <div class="review-container">
            <h3>Customer Reviews</h3>
            <ul v-if="reviews.length">
                <li v-for="(review, index) in reviews" :key="index">
                    <div>
                        <strong>{{ review.name }}</strong> 
                        <span> ({{ review.date }}) - {{ review.rating }} stars</span>
                    </div>
                    <p>"{{ review.review }}"</p>
                    <div>Recommend: {{ review.recommend }}</div>
                </li>
            </ul>
            <p v-else>No reviews yet. Be the first to review!</p>
        </div>
    `,
    props: {
        reviews: {
            type: Array,
            required: true,
            default: () => []
        }
    }
};

export { reviewList };