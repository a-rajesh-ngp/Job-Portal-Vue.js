<template>
    <v-dialog 
        :model-value="modelValue"
        @update:model-value="close"
        max-width="700"
    >
        <v-card>
            <v-card-title>Applicants</v-card-title>

            <v-card-text>
                <v-alert
                    v-if="applicants.length===0"
                    type="info"
                    variant="tonal"
                >
                    No applicants yet.
                </v-alert>

                <v-list v-else>
                    <v-list-item 
                        v-for="app in applicants" :key="app.userId"
                    >
                        <v-list-item-title>
                            Name: {{ authStore.getNameById(app.userId) }}
                        </v-list-item-title>

                        <v-list-item-subtitle>
                            Status:
                            <v-chip
                                size="small"
                                class="ml-2"
                                :color="
                                    app.status ==='selected'
                                    ? 'success'
                                    :app.status ==='rejected'
                                    ? 'error'
                                    : 'info'
                                "
                            >
                                {{ app.status || 'Pending' }}
                            </v-chip>
                        </v-list-item-subtitle>

                        <template #append>
                            <v-btn
                                size="small"
                                color="success"
                                variant="text"
                                :disabled="app.status === 'selected'"
                                @click="select(app.id)"
                            >
                                Select
                            </v-btn>

                            <v-btn
                                size="small"
                                color="error"
                                variant="text"
                                :disabled="app.status === 'rejected'"
                                @click="reject(app.id)"
                            >
                                Reject
                            </v-btn>
                        </template>
                    </v-list-item>
                </v-list>
            </v-card-text>

            <v-card-actions>
                <v-spacer/>
                <v-btn @click="close">Close</v-btn>
            </v-card-actions>

        </v-card>
    </v-dialog>
</template>

<script setup>
import { computed } from 'vue';
import { useApplicationsStore } from '../../stores/applications';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore()

const props = defineProps({
    jobId: Number,
    modelValue: Boolean
})

const emit = defineEmits(['update:modelValue'])

const applicationsStore = useApplicationsStore()

const applicants = computed(() => applicationsStore.getApplicantsByJob(props.jobId))


const close = () => {
    emit('update:modelValue', false)
}

const select = (id) => {
    applicationsStore.updateApplicationStatus(id, 'selected')
}

const reject = (id) => {
    applicationsStore.updateApplicationStatus(id, 'rejected')
}

</script>