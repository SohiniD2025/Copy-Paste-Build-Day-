
                        const copyBtn = document.getElementById('copyBtn'); 
                        const pasteBtn = document.getElementById('pasteBtn'); 
                        const textArea = document.getElementById('text'); 

                        copyBtn.addEventListener('click', async () => {
                                    try {
                                    await navigator.clipboard.writeText(textArea.value);
                                    showStatus("Copied!");
                                    } 
                                    catch (err) {
                                    showStatus("Copy failed (permission?)", true);
                                    }
                        })

                        pasteBtn.addEventListener("click", async () => {
                                    try {
                                    const text = await navigator.clipboard.readText();
                                    textarea.value = text;
                                    showStatus("Pasted!");
                                    } 
                                    catch (err) {
                                    showStatus("Paste failed (permission?)", true);
                                    }
                        });
                        function showStatus(message) {
                        const status = document.getElementById("status");
                        status.textContent = message;

                        setTimeout(() => {
                        status.textContent = "";
                        }, 1500);
                        }
