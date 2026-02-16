import { defineStore } from "pinia";
import { ref } from "vue";


export const useJobsStore = defineStore('jobs', () => {
    const jobs = ref([
        {
            id:1,
            title: 'Frontend Developer',
            company: 'Google',
            description: 'Vue 3 developer needed'
        },
        {
            id:2,
            title: 'Backend Developer',
            company: 'Amazon',
            description: 'Node.js developer required'
        }
    ])

    function addJob(job) {
        jobs.value.push({
            ...job,
            id: Date.now()
        })
    }

    function updateJob(updatedJob) {
        const index = jobs.value.findIndex(j => j.id === updatedJob.id)
        if(index!==-1) {
            jobs.value[index] = {...updatedJob}
        }
    }

    function deleteJob(jobId) {
        jobs.value = jobs.value.filter(j => j.id !== jobId)
    }

    function getJobById(id) {
        return jobs.value.find(j => j.id===id)
    }

    return {
        jobs,
        addJob,
        updateJob,
        deleteJob,
        getJobById
    }

})