const trailerResponse = await fetch(
                        apiUrl + "/trailer?query=" +
                        encodeURIComponent(movie.Title + " " + movie.Year)
                    );

                    const trailerData = await trailerResponse.json();

                    if (!trailerResponse.ok || !trailerData.videoId) {
                        throw new Error("Trailer नहीं मिला");
                    }

                    const video = document.createElement("iframe");
                    video.src = trailerData.embedUrl;
                    video.width = "100%";
                    video.height = "250";
                    video.allowFullscreen = true;
                    video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

                    video.title = trailerData.title || "Movie Trailer";

                    card.appendChild(video);

                    trailerButton.innerText = "Trailer चलाएँ";

                } catch (error) {
                    trailerButton.innerText = "Trailer नहीं मिला";
                    console.error(error);
                }
            };

            card.appendChild(trailerButton);
            container.appendChild(card);
        });

    } catch (error) {
        result.innerText = "API में समस्या है! दोबारा कोशिश करें।";
        console.error(error);
    }
}
