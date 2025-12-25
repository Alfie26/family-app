<template>
  <div id="app">
    <div class="container">
      <header class="app-header">
        <h1>Управление членами семьи</h1>
        <p class="app-subtitle">Добавляйте, редактируйте и управляйте данными членов семьи</p>
      </header>
      
      <main class="app-main">
        <div v-if="loading" class="loading">Загрузка...</div>
        
        <div class="form-section">
          <h2>{{ editingMember ? 'Редактировать члена семьи' : 'Добавить нового члена семьи' }}</h2>
          <div class="form">
            <div class="form-row">
              <div class="form-group">
                <label>Фамилия *</label>
                <input v-model="formData.lastName" placeholder="Иванов" />
              </div>
              <div class="form-group">
                <label>Имя *</label>
                <input v-model="formData.firstName" placeholder="Иван" />
              </div>
              <div class="form-group">
                <label>Отчество *</label>
                <input v-model="formData.middleName" placeholder="Иванович" />
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label>Дата рождения *</label>
                <input type="date" v-model="formData.birthDate" />
              </div>
              <div class="form-group">
                <label>Роль в семье *</label>
                <select v-model="formData.relation">
                  <option value="">Выберите роль</option>
                  <option value="Отец">Отец</option>
                  <option value="Мать">Мать</option>
                  <option value="Сын">Сын</option>
                  <option value="Дочь">Дочь</option>
                  <option value="Муж">Муж</option>
                  <option value="Жена">Жена</option>
                  <option value="Бабушка">Бабушка</option>
                  <option value="Дедушка">Дедушка</option>
                  <option value="Внук">Внук</option>
                  <option value="Внучка">Внучка</option>
                  <option value="Тётя">Тётя</option>
                  <option value="Дядя">Дядя</option>
                  <option value="Племянник">Племянник</option>
                  <option value="Племянница">Племянница</option>
                  <option value="Другой">Другой родственник</option>
                </select>
              </div>
              <div class="form-group">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="formData.isApplicant" />
                  Заявитель
                </label>
              </div>
            </div>
            
            <div class="form-actions">
              <button @click="editingMember ? updateMember() : addMember()" class="btn btn-primary">
                {{ editingMember ? 'Обновить' : 'Добавить' }}
              </button>
              <button @click="clearForm" class="btn btn-secondary">Очистить</button>
              <button v-if="editingMember" @click="cancelEdit" class="btn btn-cancel">Отмена</button>
            </div>
          </div>
        </div>
        
        <div class="table-section">
          <h2>Список членов семьи ({{ familyMembers.length }})</h2>
          <div class="table-controls">
            <select v-model="filterRole" @change="filterMembers">
              <option value="">Все роли</option>
              <option value="Отец">Отец</option>
              <option value="Мать">Мать</option>
              <option value="Сын">Сын</option>
              <option value="Дочь">Дочь</option>
              <option value="Муж">Муж</option>
              <option value="Жена">Жена</option>
              <option value="Бабушка">Бабушка</option>
              <option value="Дедушка">Дедушка</option>
              <option value="Внук">Внук</option>
              <option value="Внучка">Внучка</option>
              <option value="Тётя">Тётя</option>
              <option value="Дядя">Дядя</option>
              <option value="Племянник">Племянник</option>
              <option value="Племянница">Племянница</option>
              <option value="Другой">Другой</option>
            </select>
            <button @click="refreshData" class="btn btn-refresh">Обновить</button>
          </div>
          
          <div class="export-controls">
            <button @click="exportJSON" class="btn btn-export">Экспорт JSON</button>
            <button @click="exportXML" class="btn btn-export">Экспорт XML</button>
          </div>
          
          <div class="table-container">
            <table class="table">
              <thead>
                <tr>
                  <th @click="sortBy('lastName')" class="sortable">
                    ФИО
                    <span class="sort-indicator">
                      <span v-if="sortField === 'lastName'">
                        {{ sortDirection === 'asc' ? '↑' : '↓' }}
                      </span>
                    </span>
                  </th>
                  <th @click="sortBy('birthDate')" class="sortable">
                    Дата рождения
                    <span class="sort-indicator">
                      <span v-if="sortField === 'birthDate'">
                        {{ sortDirection === 'asc' ? '↑' : '↓' }}
                      </span>
                    </span>
                  </th>
                  <th>Роль</th>
                  <th>Заявитель</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="member in sortedMembers" :key="member.id">
                  <td>{{ member.fullName || `${member.lastName} ${member.firstName} ${member.middleName}` }}</td>
                  <td>{{ formatDate(member.birthDate) }}</td>
                  <td>{{ member.relation }}</td>
                  <td>
                    <span class="badge" :class="member.isApplicant ? 'badge-yes' : 'badge-no'">
                      {{ member.isApplicant ? 'Да' : 'Нет' }}
                    </span>
                  </td>
                  <td>
                    <button @click="getRealEstate(member.id)" class="btn btn-sm btn-info">Недвижимость</button>
                    <button @click="editMember(member)" class="btn btn-sm btn-edit">✏️</button>
                    <button @click="deleteMember(member.id)" class="btn btn-sm btn-delete">🗑️</button>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <div v-if="filteredMembers.length === 0" class="empty-table">
              <p>Нет данных для отображения</p>
            </div>
          </div>
        </div>
      </main>
      
      <footer class="app-footer">
        <p>Семейное приложение &copy; 2024</p>
      </footer>
      
      <!-- Модальное окно недвижимости -->
      <div v-if="showRealEstateModal" class="modal-overlay" @click.self="closeModal">
        <div class="modal">
          <div class="modal-header">
            <h3>Данные о недвижимости</h3>
            <button class="modal-close" @click="closeModal">×</button>
          </div>
          <div class="modal-body">
            <div v-if="realEstateData.hasRealEstate">
              <h4>Есть недвижимость:</h4>
              <div v-for="(obj, index) in realEstateData.objects" :key="index" class="real-estate-item">
                <p><strong>Тип:</strong> {{ obj.type }}</p>
                <p><strong>Адрес:</strong> {{ obj.address }}</p>
                <p><strong>Собственность:</strong> {{ obj.ownership }}</p>
                <hr v-if="index < realEstateData.objects.length - 1">
              </div>
            </div>
            <div v-else>
              <p>Нет недвижимости</p>
            </div>
          </div>
          <div class="modal-footer">
            <button @click="closeModal" class="btn btn-primary">Закрыть</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/api'

export default {
  name: 'App',
  data() {
    return {
      formData: {
        lastName: '',
        firstName: '',
        middleName: '',
        birthDate: '',
        relation: '',
        isApplicant: false
      },
      filterRole: '',
      sortField: 'lastName',
      sortDirection: 'asc',
      showRealEstateModal: false,
      realEstateData: {},
      loading: false,
      editingMember: null
    }
  },
  computed: {
    familyMembers() {
      return this.$store.getters.allFamilyMembers || []
    },
    filteredMembers() {
      if (!this.filterRole) {
        return this.familyMembers
      }
      return this.familyMembers.filter(m => m.relation === this.filterRole)
    },
    sortedMembers() {
      return [...this.filteredMembers].sort((a, b) => {
        let aVal = a[this.sortField]
        let bVal = b[this.sortField]
        
        if (this.sortField === 'lastName') {
          aVal = a.fullName || `${a.lastName} ${a.firstName} ${a.middleName}`
          bVal = b.fullName || `${b.lastName} ${b.firstName} ${b.middleName}`
        }
        
        if (this.sortField === 'birthDate') {
          aVal = new Date(aVal)
          bVal = new Date(bVal)
        }
        
        if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1
        if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1
        return 0
      })
    }
  },
  methods: {
    formatDate(date) {
      if (!date) return ''
      return new Date(date).toLocaleDateString('ru-RU')
    },
    
    validateForm() {
      // Проверка обязательных полей
      if (!this.formData.lastName.trim() ||
          !this.formData.firstName.trim() ||
          !this.formData.middleName.trim() ||
          !this.formData.birthDate ||
          !this.formData.relation) {
        return false
      }
      
      // Проверка даты рождения
      const birthDate = new Date(this.formData.birthDate)
      const today = new Date()
      const minDate = new Date('1900-01-01')
      
      if (birthDate > today) {
        this.showNotification('Дата рождения не может быть в будущем', 'error')
        return false
      }
      
      if (birthDate < minDate) {
        this.showNotification('Дата рождения не может быть раньше 1900 года', 'error')
        return false
      }
      
      return true
    },
    
    async addMember() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        await this.$store.dispatch('addFamilyMember', this.formData)
        this.clearForm()
        this.showNotification('Член семьи добавлен!', 'success')
      } catch (error) {
        this.showNotification(error.message, 'error')
      }
    },
    
    clearForm() {
      this.formData = {
        lastName: '',
        firstName: '',
        middleName: '',
        birthDate: '',
        relation: '',
        isApplicant: false
      }
      this.editingMember = null
    },
    
    editMember(member) {
      this.formData = { ...member }
      this.editingMember = member.id
      // Прокрутка к форме
      document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' })
    },
    
    cancelEdit() {
      this.clearForm()
    },
    
    async updateMember() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        await this.$store.dispatch('updateFamilyMember', {
          id: this.editingMember,
          data: this.formData
        })
        this.clearForm()
        this.showNotification('Данные обновлены!', 'success')
      } catch (error) {
        this.showNotification(error.message, 'error')
      }
    },
    
    async deleteMember(id) {
      const member = this.familyMembers.find(m => m.id === id)
      if (!member) return
      
      const memberName = member.fullName || `${member.lastName} ${member.firstName} ${member.middleName}`
      
      if (confirm(`Удалить члена семьи "${memberName}"?`)) {
        try {
          await this.$store.dispatch('deleteFamilyMember', id)
          this.showNotification('Член семьи удален', 'success')
        } catch (error) {
          this.showNotification(error.message, 'error')
        }
      }
    },
    
    async getRealEstate(id) {
      try {
        const response = await api.getRealEstateData(id)
        this.realEstateData = response.data
        this.showRealEstateModal = true
      } catch (error) {
        this.showNotification('Ошибка при получении данных о недвижимости', 'error')
      }
    },
    
    closeModal() {
      this.showRealEstateModal = false
      this.realEstateData = {}
    },
    
    sortBy(field) {
      if (this.sortField === field) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc'
      } else {
        this.sortField = field
        this.sortDirection = 'asc'
      }
    },
    
    filterMembers() {
      // Фильтрация работает через computed свойство
    },
    
    async refreshData() {
      this.loading = true
      try {
        await this.$store.dispatch('fetchFamilyMembers')
      } catch (error) {
        this.showNotification('Ошибка при обновлении данных', 'error')
      } finally {
        this.loading = false
      }
    },
    
    showNotification(message, type = 'info') {
      const notification = document.createElement('div')
      notification.className = `notification notification-${type}`
      notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
      `
      
      // Добавляем стили если их еще нет
      if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style')
        style.id = 'notification-styles'
        style.textContent = `
          .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 4px;
            color: white;
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            animation: slideIn 0.3s ease;
          }
          .notification-success { background: #2ecc71; }
          .notification-error { background: #e74c3c; }
          .notification-info { background: #3498db; }
          .notification-warning { background: #f39c12; }
          .notification button {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            margin-left: 10px;
          }
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `
        document.head.appendChild(style)
      }
      
      document.body.appendChild(notification)
      
      // Автоматическое удаление через 3 секунды
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove()
        }
      }, 3000)
    },
    
    exportJSON() {
      const data = {
        familyMembers: this.familyMembers,
        exportDate: new Date().toISOString(),
        count: this.familyMembers.length
      }
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `family-data-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      this.showNotification('Данные экспортированы в JSON', 'success')
    },
    
    exportXML() {
      let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
      xml += '<familyMembers>\n'
      
      this.familyMembers.forEach(member => {
        xml += '  <member>\n'
        xml += `    <id>${member.id}</id>\n`
        xml += `    <fullName>${member.fullName || `${member.lastName} ${member.firstName} ${member.middleName}`}</fullName>\n`
        xml += `    <lastName>${member.lastName}</lastName>\n`
        xml += `    <firstName>${member.firstName}</firstName>\n`
        xml += `    <middleName>${member.middleName}</middleName>\n`
        xml += `    <birthDate>${member.birthDate}</birthDate>\n`
        xml += `    <relation>${member.relation}</relation>\n`
        xml += `    <isApplicant>${member.isApplicant}</isApplicant>\n`
        xml += '  </member>\n'
      })
      
      xml += '</familyMembers>'
      
      const blob = new Blob([xml], { type: 'application/xml' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `family-data-${new Date().toISOString().split('T')[0]}.xml`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      this.showNotification('Данные экспортированы в XML', 'success')
    }
  },
  mounted() {
    this.refreshData()
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background: #f5f5f5;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.app-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.app-header h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.app-subtitle {
  color: #7f8c8d;
}

.app-main {
  display: grid;
  gap: 30px;
}

.form-section,
.table-section {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.form-section h2,
.table-section h2 {
  margin-bottom: 20px;
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 10px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.form-group input,
.form-group select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: #3498db;
  color: white;
}

.btn-primary:hover {
  background: #2980b9;
}

.btn-secondary {
  background: #95a5a6;
  color: white;
}

.btn-secondary:hover {
  background: #7f8c8d;
}

.btn-cancel {
  background: #e74c3c;
  color: white;
}

.btn-cancel:hover {
  background: #c0392b;
}

.btn-refresh {
  background: #2ecc71;
  color: white;
}

.btn-refresh:hover {
  background: #27ae60;
}

.btn-export {
  background: #9b59b6;
  color: white;
}

.btn-export:hover {
  background: #8e44ad;
}

.table-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.table-controls select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.export-controls {
  display: flex;
  gap: 10px;
  margin: 10px 0;
}

.table-container {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
}

.table th,
.table td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.table th {
  background: #f8f9fa;
  font-weight: 600;
  color: #555;
}

.table th.sortable {
  cursor: pointer;
  user-select: none;
}

.table th.sortable:hover {
  background: #e9ecef;
}

.sort-indicator {
  margin-left: 5px;
  font-size: 12px;
}

.table tr:hover {
  background: #f8f9fa;
}

.badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.badge-yes {
  background: #d4edda;
  color: #155724;
}

.badge-no {
  background: #f8d7da;
  color: #721c24;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 13px;
  margin: 0 2px;
}

.btn-info {
  background: #17a2b8;
  color: white;
}

.btn-info:hover {
  background: #138496;
}

.btn-edit {
  background: #ffc107;
  color: #212529;
}

.btn-edit:hover {
  background: #e0a800;
}

.btn-delete {
  background: #dc3545;
  color: white;
}

.btn-delete:hover {
  background: #c82333;
}

.empty-table {
  text-align: center;
  padding: 40px;
  color: #6c757d;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
}

.modal-header h3 {
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #6c757d;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid #dee2e6;
  text-align: right;
}

.real-estate-item {
  margin-bottom: 15px;
}

.real-estate-item:last-child {
  margin-bottom: 0;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #3498db;
  font-weight: bold;
}

.app-footer {
  text-align: center;
  margin-top: 30px;
  padding: 20px;
  color: #7f8c8d;
  font-size: 0.9em;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .table-controls {
    flex-direction: column;
    gap: 10px;
    align-items: stretch;
  }
  
  .export-controls {
    flex-direction: column;
  }
  
  .container {
    padding: 10px;
  }
  
  .form-section,
  .table-section {
    padding: 20px;
  }
}
</style>
