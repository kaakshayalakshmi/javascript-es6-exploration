const output = document.querySelector('#output');
const waitFor = (value, fail = false) => new Promise((resolve, reject) => setTimeout(() => fail ? reject(new Error('Could not load data')) : resolve(value), 550));
const show = text => { output.textContent = text; console.log(text); };

async function loadLesson() {
  show('1. Loading lesson…');
  try { const lesson = await waitFor({ title: 'async/await', level: 'Beginner' }); show(`2. Loaded: ${lesson.title} (${lesson.level})`); }
  catch (error) { show(`Error: ${error.message}`); }
  finally { console.log('3. Finally: hide loading spinner'); }
}
document.querySelector('#runExamples').addEventListener('click', loadLesson);
document.querySelector('#runMultiple').addEventListener('click', async () => { show('Loading profile and notifications together…'); try { const [profile, notifications] = await Promise.all([waitFor('Asha'), waitFor(3)]); show(`Profile: ${profile}; notifications: ${notifications}`); } catch (error) { show(`Error: ${error.message}`); } });
document.querySelector('#loadUser').addEventListener('click', async () => { const view = document.querySelector('#userOutput'); view.innerHTML = '<p>Loading user…</p>'; try { const user = await waitFor({ name: 'Asha', role: 'UI Intern' }); view.innerHTML = `<article class="demo-item"><strong>${user.name}</strong><br>${user.role}</article>`; } catch (error) { view.innerHTML = `<p class="error">${error.message}</p>`; } });
document.querySelector('#simulateError').addEventListener('click', async () => { const view = document.querySelector('#errorOutput'); view.textContent = 'Loading…'; try { await waitFor(null, true); } catch (error) { view.textContent = `Friendly error: ${error.message}. Please retry.`; } finally { console.log('Error-demo request finished'); } });
