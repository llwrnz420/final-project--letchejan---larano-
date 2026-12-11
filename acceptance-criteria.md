# Acceptance Criteria

### Feature: Parking Slot Overview
US1:
- AC1.1: Given I open app.html, when the page loads, then I see a list or grid of parking slots clearly labeled as either "Available" or "Occupied".
- AC1.2: Given all parking slots are occupied, when I view the dashboard, then I see a message stating "Parking lot is full (0 slots available)".

### Feature: Vehicle Check-In
US2:
- AC2.1: Given an available slot, when I enter a plate number and submit the check-in form, then that slot updates to "Occupied" and displays the plate number.
- AC2.2: Given the check-in form, when I try to submit without typing a plate number, then the vehicle is not added and I see an error message saying "Please enter a plate number".

### Feature: Vehicle Check-Out
US3:
- AC3.1: Given an occupied slot, when I click the "Check Out" button on that slot, then the plate number is cleared and the slot status returns to "Available".
- AC3.2: Given I accidentally click "Check Out" on an occupied slot, when a confirmation prompt appears and I click "Cancel", then the vehicle remains parked in that slot.