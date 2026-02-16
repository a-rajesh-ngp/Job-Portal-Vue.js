import { defineStore } from "pinia";
import { useAuthStore } from "./auth";
import { computed, ref } from "vue";


export const useApplicationsStore = defineStore('applications', () => {
    const authStore = useAuthStore()

    const applications = ref([])

    // user applications
    const myApplications = computed(() => {
        if(!authStore.currentUserId) return []
        return applications.value.filter(
            app => app.userId === authStore.currentUserId
        )
    })

    function getApplicantsByJob(jobId) {
        return applications.value.filter(app => app.jobId === jobId)
    }

    function hasApplied(jobId) {
        return applications.value.some(
            app => app.jobId === jobId &&
            app.userId === authStore.currentUserId
        )
    }

    function applyForJob(jobId) {
        if(hasApplied(jobId)) return

        applications.value.push({
            id: Date.now(),
            jobId,
            userId: authStore.currentUserId,
            appliedAt: new Date().toISOString()
        })
    }

    function updateApplicationStatus(applicationId, status) {
        const app = applications.value.find(a => a.id === applicationId);
        if(app) {
            app.status = status
        }
    }

    return {
        applications,
        myApplications,
        getApplicantsByJob,
        hasApplied,
        applyForJob,
        updateApplicationStatus
    }




})