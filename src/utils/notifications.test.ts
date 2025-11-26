import { showNotification } from './notifications';
import Swal from 'sweetalert2';

vi.mock('sweetalert2');

describe('showNotification', () => {
  it('should call Swal.fire with the correct parameters', () => {
    const message = 'Test message';
    showNotification(message);

    expect(Swal.fire).toHaveBeenCalledWith({
      icon: 'success',
      title: message,
      showConfirmButton: false,
      timer: 1500,
    });
  });
});
