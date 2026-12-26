fn main() -> std::process::ExitCode {
    match oceanohub_community::run() {
        Ok(()) => std::process::ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("OceanoHub: {error:#}");
            std::process::ExitCode::FAILURE
        }
    }
}
