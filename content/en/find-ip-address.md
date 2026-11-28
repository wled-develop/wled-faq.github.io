---
id: "find-ip-address"
category: "first-steps"
order: 4
title: "How do I find the IP address of my controller?"
slug: "How_do_I_find_the_IP_address_of_my_controller"
checked: "16.0.1"
description: "Find the IP address with the WLED app, in the device list of your router or via the mDNS name. In access point mode it is 4.3.2.1."
---

The easiest way is the official **WLED app** (Android and iOS), which finds controllers in the network automatically. Alternatively, look at the device list of your router or use the mDNS address `http://<name>.local` (this usually does not work on Android).

As long as the controller runs as access point "WLED-AP", it can be reached at [http://4.3.2.1](http://4.3.2.1).
