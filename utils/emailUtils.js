import * as MailComposer from 'expo-mail-composer';

export const shareBucketList = async (destinations) => {
  const htmlBody = destinations.map(d => `
    <h2>${d.name}</h2>
    <p>${d.location}</p>
    <p>${d.notes}</p>
  `).join('');

  await MailComposer.composeAsync({
    subject: 'My Travel Bucket List',
    body: htmlBody,
    isHtml: true,
  });
};