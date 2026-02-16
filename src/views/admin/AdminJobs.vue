<template>
    <v-container>
        <div class="d-flex justify-space-between align-center mb-4">
            <h2>Admin - Jobs</h2>
            <v-btn color="primary" @click="openAddDialog">
                Add Job
            </v-btn>
        </div>

        <v-table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Company</th>
                    <th>Applicants</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="job in jobsStore.jobs" :key="job.id">
                    <td>{{ job.title }}</td>
                    <td>{{ job.company }}</td>
                    <td>
                        <v-chip
                            size="small"
                            color="primary"
                            variant="tonal"
                            @click="openApplicantsDialog(job.id)"
                        >
                            {{ getApplicantCount(job.id) }} Applicants 
                        </v-chip>
                    </td>
                    <td>
                        <v-btn size="small" @click="openEditDialog(job)">Edit</v-btn>
                        <v-btn
                            size="small"
                            color="error"
                            class="ml-2"
                            @click="openDeleteDialog(job)"
                            >
                            Delete
                        </v-btn>
                    </td>
                </tr>
            </tbody>
        </v-table>

        <v-dialog v-model="dialog" max-width="500">
            <v-card>
                <v-card-title>
                    {{ isEdit ? 'Edit Job': 'Add Job' }}
                </v-card-title>

                <v-card-text>
                    <v-text-field
                        v-model="form.title"
                        label="Job Title"
                        :rules="[requiredRule]"
                        required
                    />
                    <v-text-field
                        v-model="form.company"
                        label="Company"
                        :rules="[requiredRule]"
                        required
                    />
                    <v-textarea
                        v-model="form.description"
                        label="Description"
                    />
                </v-card-text>

                <v-card-actions>
                    <v-spacer />
                    <v-btn variant="text" @click="dialog = false">Cancel</v-btn>
                    <v-btn color="primary" :disabled="!isFormValid" @click="saveJob">Save</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <v-dialog v-model="deleteDialog" max-width="400">
            <v-card>
                <v-card-title>Confirm Delete</v-card-title>
                <v-card-text>
                    Are you sure you want to delete
                    <strong>{{ jobToDelete?.title }}</strong>
                </v-card-text>

                <v-card-actions>
                    <v-spacer />
                    <v-btn variant="text" @click="deleteDialog=false">Cancel</v-btn>
                    <v-btn color="error" @click="confirmDelete">Delete</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

        <ApplicantsDialog 
            v-model="applicantsDialog"
            :job-id="selectedJobId"
        />
    </v-container>
</template>

<script setup>
import ApplicantsDialog from './ApplicantsDialog.vue';
import { ref, reactive, computed } from 'vue';
import { useJobsStore } from '../../stores/jobs';
import { useApplicationsStore } from '../../stores/applications';

const applicationsStore = useApplicationsStore()
const jobsStore = useJobsStore()

const dialog = ref(false)
const isEdit = ref(false)
const deleteDialog = ref(false)
const applicantsDialog = ref(false)
const selectedJobId = ref(null)

const openApplicantsDialog = (jobId) => {
    selectedJobId.value = jobId
    applicantsDialog.value = true
}

const requiredRule = v=> !!v || 'Required'

const form = reactive({
    id: null,
    title: '',
    company: '',
    description: ''
})

const getApplicantCount = (jobId) => {
    return applicationsStore.getApplicantsByJob(jobId).length
}

const isFormValid = computed(() => {
    return form.title.trim() !=='' && form.company.trim()!==''    
})

const openAddDialog = () => {
    isEdit.value = false
    Object.assign(form, {
        id: null,
        title: '',
        company: '',
        description: ''
    })
    dialog.value = true
}

const openEditDialog = (job) => {
    isEdit.value = true
    Object.assign(form, job)
    dialog.value = true
}

const saveJob = () => {
    if (isEdit.value) {
        jobsStore.updateJob(form)
    } else {
        jobsStore.addJob(form)
    }
    dialog.value = false
}

const jobToDelete = ref(null)

const openDeleteDialog = (job) => {
    jobToDelete.value = job
    deleteDialog.value = true
}

const confirmDelete = () => {
    jobsStore.deleteJob(jobToDelete.value.id)
    deleteDialog.value = false
}

</script>