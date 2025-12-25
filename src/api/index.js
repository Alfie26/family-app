// Локальное хранилище - без запросов к серверу
const localStorage = {
  members: [
    { 
      id: 1, 
      lastName: 'Иванов', 
      firstName: 'Иван', 
      middleName: 'Иванович', 
      birthDate: '1980-01-01', 
      relation: 'Отец', 
      isApplicant: true,
      fullName: 'Иванов Иван Иванович'
    },
    { 
      id: 2, 
      lastName: 'Иванова', 
      firstName: 'Мария', 
      middleName: 'Петровна', 
      birthDate: '1982-02-02', 
      relation: 'Мать', 
      isApplicant: false,
      fullName: 'Иванова Мария Петровна'
    },
    { 
      id: 3, 
      lastName: 'Иванов', 
      firstName: 'Алексей', 
      middleName: 'Иванович', 
      birthDate: '2005-03-10', 
      relation: 'Сын', 
      isApplicant: false,
      fullName: 'Иванов Алексей Иванович'
    }
  ],
  nextId: 4
}

export default {
  getFamilyMembers() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: localStorage.members })
      }, 300)
    })
  },
  
  addFamilyMember(memberData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newMember = {
          ...memberData,
          id: localStorage.nextId++,
          fullName: `${memberData.lastName} ${memberData.firstName} ${memberData.middleName}`
        }
        localStorage.members.push(newMember)
        resolve({ data: newMember })
      }, 300)
    })
  },
  
  updateFamilyMember(id, memberData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = localStorage.members.findIndex(m => m.id === id)
        if (index === -1) {
          reject(new Error('Член семьи не найден'))
          return
        }
        
        const updatedMember = {
          ...localStorage.members[index],
          ...memberData,
          fullName: `${memberData.lastName} ${memberData.firstName} ${memberData.middleName}`
        }
        localStorage.members[index] = updatedMember
        resolve({ data: updatedMember })
      }, 300)
    })
  },
  
  deleteFamilyMember(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.members = localStorage.members.filter(m => m.id !== id)
        resolve({ data: {} })
      }, 300)
    })
  },
  
  getRealEstateData(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const hasRealEstate = Math.random() > 0.3
        
        if (!hasRealEstate) {
          resolve({ data: { hasRealEstate: false, objects: [] } })
          return
        }
        
        const types = ['Квартира', 'Дом', 'Дача', 'Земельный участок']
        const addresses = [
          'ул. Центральная, д. 15',
          'ул. Ленина, д. 42',
          'пр. Мира, д. 7',
          'ул. Садовая, д. 23'
        ]
        const ownerships = ['Собственность', 'Аренда', 'Безвозмездное пользование']
        
        const numObjects = Math.floor(Math.random() * 3) + 1
        const objects = Array.from({ length: numObjects }, () => ({
          type: types[Math.floor(Math.random() * types.length)],
          address: addresses[Math.floor(Math.random() * addresses.length)],
          ownership: ownerships[Math.floor(Math.random() * ownerships.length)]
        }))
        
        resolve({ data: { hasRealEstate: true, objects } })
      }, 500)
    })
  }
}
