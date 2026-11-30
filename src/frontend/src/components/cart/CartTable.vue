<template>
  <div>
    <table class="table table-hover align-middle">
      <thead>
        <tr>
          <th scope="col">Название</th>
          <th scope="col" style="width: 10%">Количество</th>
          <th scope="col">Цена</th>
          <th scope="col">Итого</th>
          <th scope="col"></th>
        </tr>
      </thead>
      <tbody>
        <CartTableRow
          v-for="(cartItem, idx) in $store.getters.cartAsArray"
          :key="idx"
          :cartItem="cartItem"
        />
        <tr v-if="!$store.getters.cartAsArray.length">
          <td colspan="5" class="text-center">Корзина пуста, <router-link to="/catalog">выберите пельмешки в каталоге</router-link></td>
        </tr>
      </tbody>
    </table>

    <!-- Блок с итогом и кнопкой -->
    <div class="d-flex justify-content-between align-items-center mt-4" v-if="$store.getters.cartAsArray.length">
      <h4>Итого: {{ totalPrice }} ₽</h4>
      <button class="btn btn-primary btn-lg" @click="createOrder" :disabled="loading">
        <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Оформить заказ
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import CartTableRow from '@/components/cart/CartTableRow.vue';
import ApiService from '@/services/api.service'; // Импортируем наш API-сервис

export default defineComponent({
  name: 'Cart',
  components: {
    CartTableRow
  },
  data() {
    return {
      loading: false
    }
  },
  computed: {
    // Считаем общую стоимость прямо из корзины
    totalPrice() {
      return this.$store.getters.cartAsArray.reduce((sum: number, item: any) => {
        return sum + (item.product.price * item.quantity);
      }, 0);
    }
  },
  methods: {
    async createOrder() {
      this.loading = true;
      try {
        // Формируем массив товаров для бэкенда
        const items = this.$store.getters.cartAsArray.map((item: any) => ({
          id: item.product.id,
          quantity: item.quantity
        }));

        // Отправляем POST-запрос (ApiService сам добавит /api в начало)
        await ApiService.post('/orders', { items });

        // Очищаем корзину (мутация из Vuex)
        this.$store.commit('clearCart'); 
        
        alert('Заказ успешно оформлен!');
        this.$router.push('/catalog');
      } catch (error) {
        console.error(error);
        alert('Ошибка при оформлении заказа. Попробуйте позже.');
      } finally {
        this.loading = false;
      }
    }
  }
})
</script>