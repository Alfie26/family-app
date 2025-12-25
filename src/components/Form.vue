<template>
  <div class="form">
    <h3>Форма ввода</h3>
    <input v-model="member.lastName" placeholder="Фамилия">
    <input v-model="member.firstName" placeholder="Имя">
    <input v-model="member.middleName" placeholder="Отчество">
    <input type="date" v-model="member.birthDate">
    <select v-model="member.relation">
      <option value="Отец">Отец</option>
      <option value="Мать">Мать</option>
    </select>
    <button @click="add">Добавить</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      member: {
        lastName: '',
        firstName: '',
        middleName: '',
        birthDate: '',
        relation: 'Отец'
      }
    }
  },
  methods: {
    add() {
      this.$store.dispatch('addFamilyMember', this.member)
      this.member = { lastName: '', firstName: '', middleName: '', birthDate: '', relation: 'Отец' }
    }
  }
}
</script>
