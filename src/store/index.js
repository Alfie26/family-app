import Vue from 'vue'
import Vuex from 'vuex'
import api from '@/api'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    familyMembers: [],
    loading: false,
    error: null
  },
  mutations: {
    SET_FAMILY_MEMBERS(state, members) {
      state.familyMembers = members
    },
    ADD_FAMILY_MEMBER(state, member) {
      state.familyMembers.push(member)
    },
    UPDATE_FAMILY_MEMBER(state, { id, data }) {
      const index = state.familyMembers.findIndex(m => m.id === id)
      if (index !== -1) {
        Vue.set(state.familyMembers, index, {
          ...state.familyMembers[index],
          ...data,
          id
        })
      }
    },
    DELETE_FAMILY_MEMBER(state, id) {
      state.familyMembers = state.familyMembers.filter(m => m.id !== id)
    },
    SET_LOADING(state, isLoading) {
      state.loading = isLoading
    },
    SET_ERROR(state, error) {
      state.error = error
    }
  },
  actions: {
    async fetchFamilyMembers({ commit }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.getFamilyMembers()
        commit('SET_FAMILY_MEMBERS', response.data)
      } catch (error) {
        commit('SET_ERROR', 'Ошибка при загрузке данных')
        console.error('Ошибка:', error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async addFamilyMember({ commit, state }, memberData) {
      commit('SET_LOADING', true)
      try {
        // Проверка уникальности
        const isDuplicate = state.familyMembers.some(member => 
          member.lastName === memberData.lastName &&
          member.firstName === memberData.firstName &&
          member.middleName === memberData.middleName &&
          member.birthDate === memberData.birthDate
        )
        
        if (isDuplicate) {
          throw new Error('Член семьи с такими данными уже существует')
        }
        
        const response = await api.addFamilyMember(memberData)
        commit('ADD_FAMILY_MEMBER', response.data)
        return response.data
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async updateFamilyMember({ commit }, { id, data }) {
      commit('SET_LOADING', true)
      try {
        const response = await api.updateFamilyMember(id, data)
        commit('UPDATE_FAMILY_MEMBER', { id, data: response.data })
        return response.data
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async deleteFamilyMember({ commit }, id) {
      commit('SET_LOADING', true)
      try {
        await api.deleteFamilyMember(id)
        commit('DELETE_FAMILY_MEMBER', id)
      } catch (error) {
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },
  getters: {
    allFamilyMembers: state => state.familyMembers,
    isLoading: state => state.loading,
    error: state => state.error
  }
})
