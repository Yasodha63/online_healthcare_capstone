# TODO: Implement Video Link Notification on Appointment Confirmation

## Backend Changes
- [x] Create server/models/Notification.js with fields: user (ref User), message, type, videoLink, createdAt, read
- [x] Create server/routes/notification.js with GET /me, POST /, PUT /:id/read
- [x] Update server/models/Appointment.js to add videoLink field
- [x] Modify server/routes/appointment.js PUT /:id/status to generate videoLink and send notification when confirmed and mode='video'

## Frontend Changes
- [x] Create client/src/components/Notification.js component to display notifications
- [x] Update client/src/components/Dashboard.js to display notifications for patients
- [x] Update client/src/App.js to add notification route if needed
- [x] Update client/src/components/VideoConsultation.js to use stored videoLink from appointment

## Testing
- [ ] Test the flow: Doctor confirms video appointment, patient sees notification with link
