// 408 Lab 桌面启动器
//
// 单文件 exe：内嵌 dist 静态资源，启动本地 HTTP 服务并自动打开系统浏览器。
// 相比 Electron 方案更轻量、无 GUI 依赖、无 asar 完整性问题。
package main

import (
	"embed"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"syscall"
	"time"
	"unsafe"
)

//go:embed dist
var distFS embed.FS

func main() {
	log.SetFlags(log.LstdFlags)

	// 从 embed.FS 取出 dist 子树
	sub, err := fs.Sub(distFS, "dist")
	if err != nil {
		fatal("读取内嵌资源失败", err)
	}

	mux := http.NewServeMux()
	mux.Handle("/", http.FileServer(http.FS(sub)))

	// 只监听本机随机端口
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		fatal("启动本地服务失败", err)
	}
	port := ln.Addr().(*net.TCPAddr).Port
	url := fmt.Sprintf("http://127.0.0.1:%d/", port)

	srv := &http.Server{Handler: mux}
	go func() {
		if err := srv.Serve(ln); err != nil && err != http.ErrServerClosed {
			log.Printf("服务异常: %v", err)
		}
	}()

	setConsoleTitle("408 Lab · 实践学习平台")
	fmt.Println("========================================")
	fmt.Println("  408 Lab · 实践学习平台")
	fmt.Println("========================================")
	fmt.Println()
	fmt.Println("  已启动！浏览器将自动打开。")
	fmt.Println("  若未自动打开，请复制下方地址到浏览器：")
	fmt.Println("  " + url)
	fmt.Println()
	fmt.Println("  关闭此窗口即可退出程序。")
	fmt.Println("========================================")

	// 稍等确保服务就绪后打开浏览器
	time.Sleep(250 * time.Millisecond)
	openBrowser(url)

	// 阻塞等待：用控制台输入保持进程存活；若从资源管理器双击，
	// 该进程会随浏览器使用持续运行，用户关闭窗口或按 Ctrl+C 退出。
	select {}
}

// setConsoleTitle 设置 Windows 控制台标题（其他平台忽略）
func setConsoleTitle(title string) {
	if runtime.GOOS != "windows" {
		return
	}
	kernel32, err := syscall.LoadDLL("kernel32.dll")
	if err != nil {
		return
	}
	defer kernel32.Release()
	proc, err := kernel32.FindProc("SetConsoleTitleW")
	if err != nil {
		return
	}
	p, err := syscall.UTF16PtrFromString(title)
	if err != nil {
		return
	}
	_, _, _ = proc.Call(uintptr(unsafe.Pointer(p)))
}

func openBrowser(url string) {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	case "darwin":
		cmd = exec.Command("open", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	cmd.Stdout = nil
	cmd.Stderr = nil
	if err := cmd.Start(); err != nil {
		log.Printf("自动打开浏览器失败，请手动访问 %s: %v", url, err)
	}
}

func fatal(msg string, err error) {
	fmt.Fprintf(os.Stderr, "%s: %v\n", msg, err)
	// 写入错误日志到 exe 同级，便于排查
	if exe, e := os.Executable(); e == nil {
		p := filepath.Join(filepath.Dir(exe), "launcher-error.log")
		_ = os.WriteFile(p, []byte(fmt.Sprintf("%s: %v\n", msg, err)), 0644)
	}
	os.Exit(1)
}
