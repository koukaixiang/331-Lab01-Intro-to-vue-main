import { reactive, toRefs } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

const reviewForm = {
    template: /*html*/`
        <form class="review-form" @submit.prevent="onSubmit">
            <h3>Leave a Review</h3>
            
            <label for="name">Your Name:</label>
            <input 
                id="name" 
                v-model="name" 
                required
                placeholder="Enter your name"
            >

            <label for="review">Review:</label>
            <textarea 
                id="review" 
                v-model="review" 
                required
                placeholder="Share your experience..."
            ></textarea>

            <label for="rating">Rating:</label>
            <select id="rating" v-model.number="rating" required>
                <option value="">Select rating</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Poor</option>
                <option value="1">1 - Very Poor</option>
            </select>

            <label for="recommend">Would you recommend this product?</label>
            <select id="recommend" v-model="recommend" required>
                <option value="">Select an option</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
            </select>

            <button type="submit" class="button">Submit Review</button>
        </form>
    `,
    emits: ['review-submitted'], 
    setup(props, { emit }) {
        const form = reactive({
            name: '',
            review: '',
            rating: null,
            recommend: ''
        });

        function onSubmit() {
            
            if (!form.name || !form.review || !form.rating || !form.recommend) {
                alert('Please fill in all fields!');
                return;
            }

            
            emit('review-submitted', {
                name: form.name,
                review: form.review,
                rating: form.rating,
                recommend: form.recommend,
                date: new Date().toLocaleDateString()
            });

            
            form.name = '';
            form.review = '';
            form.rating = null;
            form.recommend = '';
        }

        
        return {
            ...toRefs(form),
            onSubmit
        };
    }
};

export { reviewForm }; 