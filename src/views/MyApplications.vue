<template>
    <v-container>
        <h2 class="mb-4">My Applications</h2>
        
        <v-alert
            v-if="myAppliedJobs.length===0"
            type="info"
            variant="tonal"
        >
            You have not applied to any jobs yet.
        </v-alert>

        <v-row v-else>
            <v-col 
                v-for="app in myAppliedJobs" :key="app.id"
                cols="12"
                md="6"
            >
                <v-card>
                    <v-card-title>
                        {{ app.job?.title}}
                    </v-card-title>

                    <v-card-subtitle>
                        {{ app.job?.company }}
                    </v-card-subtitle>

                    <v-card-text>
                        <div class="mb-2">
                            {{ app.job?.description }}
                        </div>

                    
                        <v-spacer/>
                        <v-chip
                            size="small"
                            class="mt-2"
                            :color="
                                app.status === 'selected'
                                    ? 'success'
                                    : app.status === 'rejected'
                                    ? 'error'
                                    : 'info'
                            "
                        >
                            {{ 
                                app.status === 'selected'
                                    ? 'Selected for Interview'
                                    : app.status === 'rejected'
                                    ? 'Rejected'
                                    : 'Applied'
                            }}
                        </v-chip>

                    </v-card-text>
                </v-card>

            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { computed } from 'vue';
import { useApplicationsStore } from '../stores/applications';
import { useJobsStore } from '../stores/jobs';

const applicationsStore = useApplicationsStore()
const jobsStore = useJobsStore()

const myAppliedJobs = computed(() => {
    return applicationsStore.myApplications.map(app => {
        const job = jobsStore.getJobById(app.jobId)
        return {
            ...app,
            job
        }
    })
})

function jobTitle(jobId) {
    return jobsStore.jobs.find(j => j.id === jobId)?.title || 'Unknown'
}

</script>