import {showAlert} from "./alerts";
import {api} from "./api";

export const updateSettings = async (data, type) => {

    const endpoint = `users/${type === 'password' ? 'updatePassword' : 'updateMe'}`;
    try {
        const res = await api.patch(endpoint, data);

        if (res.data.status === 'success') {
            showAlert('success', 'Data updated successfully');
        }
    } catch (err) {
        showAlert('error', err.response.data.message);
    }
}