-- mk_menu_default - Cliente principal
-- Autor: maakitaa
-- Inspirado y compatible con esx_menu_default

local menuOpen = false
local menuData = nil

RegisterNetEvent('esx_menu_default:openMenu', function(data, cb)
    SetNuiFocus(true, true)
    menuOpen = true
    menuData = data
    SendNUIMessage({
        action = 'openMenu',
        data = data
    })
    -- Callback para respuesta
    RegisterNUICallback('menuSubmit', function(result, _)
        SetNuiFocus(false, false)
        menuOpen = false
        if cb then cb(result) end
    end)
    RegisterNUICallback('menuCancel', function(_, _)
        SetNuiFocus(false, false)
        menuOpen = false
        if cb then cb(nil) end
    end)
end)

RegisterNetEvent('esx_menu_default:closeMenu', function()
    SetNuiFocus(false, false)
    menuOpen = false
    SendNUIMessage({ action = 'closeMenu' })
end)

-- Mejoras: cierre con ESC, protección doble apertura
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        if menuOpen and IsControlJustReleased(0, 322) then -- ESC
            SetNuiFocus(false, false)
            menuOpen = false
            SendNUIMessage({ action = 'closeMenu' })
        end
    end
end)
