<template>
    <v-container>
        <h2 class="mb-4">Available Jobs</h2>

        <v-alert
            v-if="jobsStore.jobs.length===0"
            type="info"
            variant="tonal"
        >
            No jobs available
        </v-alert>

        <v-row>
            <v-col
                v-for="job in jobsStore.jobs" :key="job.id"
                cols="12"
                md="6"
            >
                <v-card>
                    <v-card-title>{{ job.title }}</v-card-title>
                    <v-card-subtitle>{{ job.company }}</v-card-subtitle>
                    <v-card-text>
                        {{ job.description }}
                    </v-card-text>

                    <v-card-actions>
                        <v-spacer />
                        <v-btn
                            color="primary"
                            :disabled="applicationsStore.hasApplied(job.id)"
                            @click="applyJob(job.id)"
                        >
                            {{ applicationsStore.hasApplied(job.id)? 'Applied': 'Apply' }}
                        </v-btn>
                    </v-card-actions>
                </v-card>

            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { useJobsStore } from '../stores/jobs';
import { useApplicationsStore } from '../stores/applications';

const jobsStore = useJobsStore()
const applicationsStore = useApplicationsStore()

const applyJob = (jobId) => {
    applicationsStore.applyForJob(jobId)
}



</script>